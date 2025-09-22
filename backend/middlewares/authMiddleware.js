// middlewares/authMiddleware.js
const { verifyAccessToken } = require('../utils/jwt');
const { findById } = require('../services/userService');

/**
 * Express middleware to protect routes.
 * Expects Authorization: Bearer <token>
 */
async function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing token' });

  const token = header.slice(7);
  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  try {
    const user = await findById(payload.sub);
    if (!user || !user.is_active) return res.status(401).json({ error: 'Invalid user' });
    // attach safe user object (exclude secrets)
    req.user = user;
    return next();
  } catch (err) {
    return next(err);
  }
}

/**
 * Role-based guard: pass allowed roles array
 */
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    if (req.user.role === 'superadmin') return next(); // superadmin bypass
    if (!allowedRoles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}

module.exports = { requireAuth, requireRole };
