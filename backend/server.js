// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const morgan = require('morgan');
// const cookieParser = require('cookie-parser');
// const csrf = require('csurf');

// const sequelize = require('./config/database');
// const redisClient = require('./config/redis');
// const { seedDefaultAccounts } = require('./seed/superAdminSeeder');

// // Routes
// const authRoutes = require('./routes/authRoutes');
// const adminRoutes = require('./routes/adminRoutes');
// const superAdminRoutes = require('./routes/superAdminRoutes');

// // Middlewares
// const { errorHandler } = require('./middlewares/errorHandler');

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middlewares
// app.use(cookieParser());
// app.use(express.json());
// app.use(morgan('dev'));
// app.use(cors({
//     origin: process.env.CLIENT_URL || 'http://localhost:5173',
//     credentials: true, // allow cookies
// }));

// // ----------------------
// // CSRF Protection Setup
// // ----------------------
// const csrfProtection = csrf({
//     cookie: {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === 'production',
//         sameSite: 'None',
//     },
// });

// // Route to fetch CSRF token (frontend should call this first)
// app.get('/api/csrf-token', csrfProtection, (req, res) => {
//     res.json({ csrfToken: req.csrfToken() });
// });

// // ----------------------
// // Routes
// // ----------------------
// // Auth routes typically need CSRF, but login/2FA can skip CSRF for first request
// app.use('/api/auth', authRoutes);

// // Protected routes (require CSRF token)
// app.use('/api/admin', csrfProtection, adminRoutes);
// app.use('/api/superadmin', csrfProtection, superAdminRoutes);

// // ----------------------
// // Health check
// // ----------------------
// app.get('/health', async (req, res) => {
//     try {
//         await sequelize.authenticate();
//         await redisClient.ping();
//         res.json({ status: 'ok', db: 'connected', redis: 'connected' });
//     } catch (err) {
//         res.status(500).json({ status: 'error', message: err.message });
//     }
// });

// // ----------------------
// // Error handler
// // ----------------------
// app.use(errorHandler);

// // ----------------------
// // Start server
// // ----------------------
// (async () => {
//     try {
//         await sequelize.authenticate();
//         console.log('✅ Database connected');

//         await sequelize.sync({ alter: false });
//         console.log('✅ Models synced');

//         await seedDefaultAccounts();

//         app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
//     } catch (err) {
//         console.error('❌ Failed to start server:', err);
//         process.exit(1);
//     }
// })();



// Fixed app.js - Remove redundant CSRF from route mounting
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const csrf = require('csurf');

const sequelize = require('./config/database');
const redisClient = require('./config/redis');
const { seedDefaultAccounts } = require('./seed/superAdminSeeder');
const swaggerDocs=require("./config/swagger")

// Routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const superAdminRoutes = require('./routes/superAdminRoutes');
const searchRoute=require('./routes/searchRoutes');
const exportRoutes = require('./routes/exportRoutes');


// Middlewares
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cookieParser());
app.use(express.json());
app.use(morgan('dev'));
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
}));

// ----------------------
// CSRF Protection Setup
// ----------------------
const csrfProtection = csrf({
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
    },
});

// Route to fetch CSRF token
app.get('/api/csrf-token', csrfProtection, (req, res) => {
    res.json({ csrfToken: req.csrfToken() });
});

// Initialize Swagger Docs
swaggerDocs(app);

// ----------------------
// Routes - Let individual routes handle CSRF
// ----------------------
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/superadmin', superAdminRoutes); // Remove global CSRF here
app.use('/api/user',searchRoute);
app.use('/api/exports', exportRoutes);


// ----------------------
// Health check
// ----------------------
app.get('/health', async (req, res) => {
    try {
        await sequelize.authenticate();
        await redisClient.ping();
        res.json({ status: 'ok', db: 'connected', redis: 'connected' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
});

// ----------------------
// Error handler
// ----------------------
app.use(errorHandler);

// ----------------------
// Start server
// ----------------------
(async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connected');

        await sequelize.sync({ alter: false });
        console.log('✅ Models synced');

        await seedDefaultAccounts();

        app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
    } catch (err) {
        console.error('❌ Failed to start server:', err);
        process.exit(1);
    }
})();