// utils/jwt.js
const jwt = require('jsonwebtoken');
const redis = require('../config/redis');

const ACCESS_TTL_SECONDS = parseInt(process.env.ACCESS_TTL_SECONDS || `${15 * 60}`, 10); // 15m
const REFRESH_TTL_SECONDS = parseInt(process.env.REFRESH_TTL_SECONDS || `${7 * 24 * 60 * 60}`, 10); // 7 days
const JWT_SECRET = process.env.JWT_SECRET || 'verysecret';
const REFRESH_PREFIX = 'refresh_token:'; // redis key prefix

function signAccessToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: ACCESS_TTL_SECONDS + 's' });
}

function verifyAccessToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

async function signRefreshToken(userId) {
  // refresh token is JWT too, but tracked in Redis for rotation/invalidations
  const token = jwt.sign({ sub: userId, type: 'refresh' }, JWT_SECRET, { expiresIn: REFRESH_TTL_SECONDS + 's' });
  // store in Redis to allow server-side invalidate / rotation
  await redis.set(`${REFRESH_PREFIX}${userId}`, token, 'EX', REFRESH_TTL_SECONDS);
  return token;
}

async function verifyRefreshToken(token) {
  const payload = jwt.verify(token, JWT_SECRET);
  if (!payload || payload.type !== 'refresh') throw new Error('Invalid refresh token');
  const userId = payload.sub;
  const stored = await redis.get(`${REFRESH_PREFIX}${userId}`);
  if (!stored || stored !== token) throw new Error('Refresh token revoked or replaced');
  return userId;
}

async function revokeRefreshToken(userId) {
  await redis.del(`${REFRESH_PREFIX}${userId}`);
}

module.exports = {
  signAccessToken,
  verifyAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  revokeRefreshToken,
  ACCESS_TTL_SECONDS,
  REFRESH_TTL_SECONDS,
};
