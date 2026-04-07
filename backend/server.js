require("dotenv").config();

const express = require("express");
const morgan = require("morgan");

const logger = require("./utils/logger");

const sequelize = require("./config/database");
const redisClient = require("./config/redis");
const swaggerDocs = require("./config/swagger");
const cookieParser = require("cookie-parser");

const { seedDefaultAccounts } = require("./seed/superAdminSeeder");

// middlewares
const applySecurity = require("./middlewares/security");
const { apiLimiter, authLimiter } = require("./middlewares/rateLimiter");
const { errorHandler } = require("./middlewares/errorHandler");

// routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const superAdminRoutes = require("./routes/superAdminRoutes");
const searchRoutes = require("./routes/searchRoutes");
const exportRoutes = require("./routes/exportRoutes");

const csrf = require("csurf");

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cookieParser());

//
// Security middleware (helmet, cors, cookieParser, json, hpp)
//
applySecurity(app);

//
// Logging
//
app.use(
  morgan("combined", {
    stream: { write: (msg) => logger.info(msg.trim()) },
  }),
);

//
// Global rate limit
//
app.use("/api", apiLimiter);

//
// Auth brute-force protection
//
app.use("/api/auth", authLimiter);

//
// CSRF
//
const csrfProtection = csrf({
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  },
});

app.get("/api/csrf-token", csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

//
// Swagger
//
swaggerDocs(app);

//
// Routes
//
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/superadmin", superAdminRoutes);
app.use("/api/user", searchRoutes);
app.use("/api/exports", exportRoutes);

//
// Health check
//
app.get("/health", async (req, res) => {
  try {
    await sequelize.authenticate();
    await redisClient.ping();

    res.json({
      status: "ok",
      db: "connected",
      redis: "connected",
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
});

//
// Error handler (always last)
//
app.use(errorHandler);

//
// Start server with retries
//
const startServer = async (retryCount = 0) => {
  const MAX_RETRIES = 10;
  const RETRY_DELAY = 5000;

  try {
    await sequelize.authenticate();
    logger.info("✅ Database connected");

    await redisClient.ping();
    logger.info("✅ Redis connected");

    if (process.env.NODE_ENV === "development") {
      await sequelize.sync();
      logger.info("✅ Models synced (dev only)");
    }

    await seedDefaultAccounts();

    app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    logger.error(
      `❌ Failed to start server (attempt ${retryCount + 1}/${MAX_RETRIES}):`,
      err.message,
    );

    if (retryCount < MAX_RETRIES) {
      logger.info(`🔄 Retrying in ${RETRY_DELAY / 1000}s...`);
      setTimeout(() => startServer(retryCount + 1), RETRY_DELAY);
    } else {
      logger.error("💀 Max retries reached. Exiting.");
      process.exit(1);
    }
  }
};

startServer();

// // Fixed app.js - Remove redundant CSRF from route mounting
// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const morgan = require("morgan");
// const cookieParser = require("cookie-parser");
// const csrf = require("csurf");
// const helmet = require("helmet");
// const rateLimit = require("express-rate-limit");
// const hpp = require("hpp");

// const logger = require("./utils/logger");

// const sequelize = require("./config/database");
// const redisClient = require("./config/redis");
// const { seedDefaultAccounts } = require("./seed/superAdminSeeder");
// const swaggerDocs = require("./config/swagger");

// // Routes
// const authRoutes = require("./routes/authRoutes");
// const adminRoutes = require("./routes/adminRoutes");
// const superAdminRoutes = require("./routes/superAdminRoutes");
// const searchRoute = require("./routes/searchRoutes");
// const exportRoutes = require("./routes/exportRoutes");

// // Middlewares
// const { errorHandler } = require("./middlewares/errorHandler");

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middlewares
// app.use(cookieParser());
// app.use(express.json({ limit: "1mb" }));
// // Trust proxy (important if using nginx / cloudflare / load balancer)
// app.set("trust proxy", 1);
// // Security Headers
// app.use(helmet());
// // Prevent HTTP Parameter Pollution
// app.use(hpp());

// // Morgan with Winston stream
// app.use(
//   morgan("combined", {
//     stream: { write: (message) => logger.info(message.trim()) },
//   }),
// );

// app.use(
//   cors({
//     origin: process.env.CLIENT_URL || "http://localhost:5173",
//     credentials: true,
//   }),
// );

// // Global API rate limiter
// const apiLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 500,
//   standardHeaders: true,
//   legacyHeaders: false,
//   message: {
//     error: "Too many requests. Please try again later.",
//   },
// });

// app.use("/api", apiLimiter);

// const authLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 10,
//   message: {
//     error: "Too many login attempts. Try again later.",
//   },
// });
// app.use("/api/auth", authLimiter, authRoutes);
// // ----------------------
// // CSRF Protection Setup
// // ----------------------
// const csrfProtection = csrf({
//   cookie: {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
//   },
// });

// // Route to fetch CSRF token
// app.get("/api/csrf-token", csrfProtection, (req, res) => {
//   res.json({ csrfToken: req.csrfToken() });
// });

// // Initialize Swagger Docs
// swaggerDocs(app);

// // ----------------------
// // Routes - Let individual routes handle CSRF
// // ----------------------
// // app.use("/api/auth", authRoutes);
// app.use("/api/admin", adminRoutes);
// app.use("/api/superadmin", superAdminRoutes); // Remove global CSRF here
// app.use("/api/user", searchRoute);
// app.use("/api/exports", exportRoutes);

// // ----------------------
// // Health check
// // ----------------------
// app.get("/health", async (req, res) => {
//   try {
//     await sequelize.authenticate();
//     await redisClient.ping();
//     res.json({ status: "ok", db: "connected", redis: "connected" });
//   } catch (err) {
//     res.status(500).json({ status: "error", message: err.message });
//   }
// });

// // ----------------------
// // Error handler
// // ----------------------
// app.use(errorHandler);

// // ----------------------
// // Start server
// // ----------------------
// (async () => {
//   try {
//     await sequelize.authenticate();
//     logger.info("✅ Database connected");

//     if (process.env.NODE_ENV === "development") {
//       await sequelize.sync();
//       logger.info("✅ Models synced (dev only)");
//     }

//     await seedDefaultAccounts();

//     app.listen(PORT, () => logger.info(`🚀 Server running on port ${PORT}`));
//   } catch (err) {
//     logger.error("❌ Failed to start server:", err);
//     process.exit(1);
//   }
// })();
