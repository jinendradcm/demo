const argon2 = require('argon2');

/**
 * Hash a plaintext password using Argon2
 */
async function hashPassword(password) {
  return await argon2.hash(password, { type: argon2.argon2id });
}

/**
 * Compare a plaintext password with a stored hash
 */
async function comparePassword(password, storedHash) {
  if (!storedHash) return false;
  try {
    return await argon2.verify(storedHash, password);
  } catch {
    return false;
  }
}

module.exports = {
  hashPassword,
  comparePassword,
};
