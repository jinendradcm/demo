// utils/jwt.js
const jwt = require("jsonwebtoken");
const redis = require("../config/redis");
const logger = require("./logger");

const ACCESS_SECRET =
  process.env.JWT_ACCESS_SECRET ||
  process.env.JWT_SECRET ||
  "access-secret-fallback";
const REFRESH_SECRET =
  process.env.JWT_REFRESH_SECRET ||
  process.env.JWT_SECRET ||
  "refresh-secret-fallback";

// Time-to-live in seconds
const ACCESS_TTL_SECONDS = 15 * 60; // default 15m
const REFRESH_TTL_SECONDS = 7 * 24 * 60 * 60; // default 7 days

const REFRESH_PREFIX = "refresh_token:"; // redis key prefix

function signAccessToken(payload) {
  // Use JWT_ACCESS_EXP if available, otherwise fallback to ACCESS_TTL_SECONDS
  const expiresIn = process.env.JWT_ACCESS_EXP || ACCESS_TTL_SECONDS + "s";
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn });
}

function verifyAccessToken(token) {
  return jwt.verify(token, ACCESS_SECRET);
}

async function signRefreshToken(userId) {
  const expiresIn = process.env.JWT_REFRESH_EXP || REFRESH_TTL_SECONDS + "s";
  const token = jwt.sign({ sub: userId, type: "refresh" }, REFRESH_SECRET, {
    expiresIn,
  });

  // store in Redis to allow server-side invalidate / rotation
  // We use REFRESH_TTL_SECONDS for redis expiry
  await redis.set(
    `${REFRESH_PREFIX}${userId}`,
    token,
    "EX",
    REFRESH_TTL_SECONDS,
  );
  return token;
}

async function verifyRefreshToken(token) {
  const payload = jwt.verify(token, REFRESH_SECRET);
  if (!payload || payload.type !== "refresh")
    throw new Error("Invalid refresh token");
  const userId = payload.sub;
  const stored = await redis.get(`${REFRESH_PREFIX}${userId}`);
  if (!stored || stored !== token)
    throw new Error("Refresh token revoked or replaced");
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
