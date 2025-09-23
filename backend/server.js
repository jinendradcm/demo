require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser'); // 🆕
const csrf = require('csurf'); // 🆕

const sequelize = require('./config/database');
const redisClient = require('./config/redis');
const { seedDefaultAccounts } = require('./seed/superAdminSeeder');

// Routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const superAdminRoutes = require('./routes/superAdminRoutes');

// Middlewares
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173', // 🆕 adjust for frontend
    credentials: true // 🆕 allow cookies
}));
app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser()); // 🆕

// Setup CSRF protection
const csrfProtection = csrf({ cookie: true }); // 🆕

// Route to fetch CSRF token for frontend
app.get('/api/csrf-token', csrfProtection, (req, res) => { // 🆕
    res.json({ csrfToken: req.csrfToken() });
});

// Routes (protect these with CSRF middleware if needed)
app.use('/api/auth', csrfProtection, authRoutes); // 🆕
app.use('/api/admin', csrfProtection, adminRoutes); // 🆕
app.use('/api/superadmin', csrfProtection, superAdminRoutes); // 🆕

// Health check
app.get('/health', async(req, res) => {
    try {
        await sequelize.authenticate();
        await redisClient.ping();
        res.json({ status: 'ok', db: 'connected', redis: 'connected' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
});

// Error handler
app.use(errorHandler);

// Start server and initialize resources
(async() => {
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