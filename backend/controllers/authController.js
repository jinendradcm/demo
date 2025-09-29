// // controllers/authController.js
// const speakeasy = require('speakeasy');
// const qrcode = require('qrcode');
// const { findByEmail, findById } = require('../services/userService');
// const { comparePassword } = require('../utils/crypto');
// const {
//   signAccessToken,
//   signRefreshToken,
//   verifyRefreshToken,
//   revokeRefreshToken,
//   ACCESS_TTL_SECONDS,
// } = require('../utils/jwt');
// const { User } = require('../models');

// async function login(req, res, next) {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password)
//       return res.status(400).json({ error: 'email & password required' });

//     const user = await findByEmail(email);
//     if (!user) return res.status(401).json({ error: 'Invalid credentials' });

//     const passwordCheck = await comparePassword(password, user.password_hash);
//     if (!passwordCheck) return res.status(401).json({ error: 'Invalid credentials' });

//     if (!user.is_active) return res.status(403).json({ error: 'Account disabled' });

//     // Fetch full user with secrets
//     const dbUser = await User.scope('withSecrets').findByPk(user.id);

//     // Superadmin logic: must enable 2FA
//     if (dbUser.role === 'superadmin'|| dbUser.role =='admin') {
//       let twoFactorRequired = true;
//       let qrDataUrl = null;
//       let otpauth_url = null;

//       if (!dbUser.two_factor_enabled) {
//         const secret = speakeasy.generateSecret({
//           name: `ApolloPlatform (${dbUser.email})`,
//           length: 20,
//         });
//         dbUser.two_factor_secret = secret.base32;
//         await dbUser.save();

//         qrDataUrl = await qrcode.toDataURL(secret.otpauth_url);
//         otpauth_url = secret.otpauth_url;
//       }
//     dbUser.last_login_at = new Date();
//     await dbUser.save();


//       return res.json({
//         two_factor_required: true,
//         qr: qrDataUrl,
//         otpauth_url,
//         user: dbUser.toSafeJSON(),
//         user_id: dbUser.id,
//       });
//     }

//     // Admin & normal users: optional 2FA
//     if (dbUser.two_factor_enabled) {
//       // Require 2FA verification
//       return res.json({
//         two_factor_required: true,
//         user: dbUser.toSafeJSON(),
//         user_id: dbUser.id,
//       });
//     }

//     // No 2FA — issue tokens directly
//     const payload = { sub: dbUser.id, role: dbUser.role };
//     const access = signAccessToken(payload);
//     const refresh = await signRefreshToken(dbUser.id);

//     dbUser.last_login_at = new Date();
//     await dbUser.save();

//     return res.json({
//       access_token: access,
//       refresh_token: refresh,
//       expires_in: ACCESS_TTL_SECONDS,
//       user: dbUser.toSafeJSON(),
//       two_factor_required: false,
//     });
//   } catch (err) {
//     next(err);
//   }
// }

// // Verify 2FA for superadmin and optional 2FA users
// async function verify2fa(req, res, next) {
//   try {
//     const { token, user_id } = req.body;
//     if (!token || !user_id)
//       return res.status(400).json({ error: 'token and user_id required' });

//     const dbUser = await User.scope('withSecrets').findByPk(user_id);
//     if (!dbUser || !dbUser.two_factor_secret)
//       return res.status(400).json({ error: '2FA not setup or not allowed' });

//     const verified = speakeasy.totp.verify({
//       secret: dbUser.two_factor_secret,
//       encoding: 'base32',
//       token,
//       window: 1,
//     });

//     if (!verified) return res.status(400).json({ error: 'Invalid TOTP' });

//     dbUser.two_factor_enabled = true;
//     await dbUser.save();

//     const access = signAccessToken({ sub: dbUser.id, role: dbUser.role });
//     const refresh = await signRefreshToken(dbUser.id);

//     return res.json({
//       ok: true,
//       tokens: { access_token: access, refresh_token: refresh },
//       user: dbUser.toSafeJSON(),
//     });
//   } catch (err) {
//     next(err);
//   }
// }

// // Refresh tokens
// async function refresh(req, res, next) {
//   try {
//     const { refresh_token } = req.body;
//     if (!refresh_token) return res.status(400).json({ error: 'refresh_token required' });

//     let userId;
//     try {
//       userId = await verifyRefreshToken(refresh_token);
//     } catch {
//       return res.status(401).json({ error: 'Invalid refresh token' });
//     }

//     const user = await findById(userId);
//     if (!user) return res.status(401).json({ error: 'User not found' });

//     await revokeRefreshToken(userId);
//     const newRefresh = await signRefreshToken(userId);
//     const access = signAccessToken({ sub: userId, role: user.role });

//     return res.json({
//       access_token: access,
//       refresh_token: newRefresh,
//       expires_in: ACCESS_TTL_SECONDS,
//       user: user.toSafeJSON(),
//     });
//   } catch (err) {
//     next(err);
//   }
// }

// // Logout
// async function logout(req, res, next) {
//   try {
//     const { refresh_token } = req.body;
//     if (!refresh_token) return res.status(400).json({ error: 'refresh_token required' });

//     let userId;
//     try {
//       userId = await verifyRefreshToken(refresh_token);
//     } catch {
//       return res.json({ ok: true });
//     }

//     await revokeRefreshToken(userId);
//     return res.json({ ok: true });
//   } catch (err) {
//     next(err);
//   }
// }

// // Verify JWT access token
// async function verify(req, res, next) {
//   try {
//     // `requireAuth` middleware already attaches user to req.user
//     if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

//     return res.json({
//       ok: true,
//       user: req.user, // contains id, role, etc.
//     });
//   } catch (err) {
//     next(err);
//   }
// }

// module.exports = {
//   login,
//   refresh,
//   logout,
//   verify2fa,
//   verify,
// };

const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const pool = require('../config/dbPool'); 
const { comparePassword } = require('../utils/crypto');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  revokeRefreshToken,
  ACCESS_TTL_SECONDS,
} = require('../utils/jwt');

// ----------------------
// LOGIN
// ----------------------
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'email & password required' });

    const [rows] = await pool.query(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    const user = rows[0];
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const passwordCheck = await comparePassword(password, user.password_hash);
    if (!passwordCheck) return res.status(401).json({ error: 'Invalid credentials' });

    if (!user.is_active) return res.status(403).json({ error: 'Account disabled' });

    let twoFactorRequired = false;
    let qrDataUrl = null;
    let otpauth_url = null;

    // 2FA Setup for Admin/Superadmin
    if ((user.role === 'superadmin' || user.role === 'admin') && !user.two_factor_enabled) {
      const secret = speakeasy.generateSecret({
        name: `ApolloPlatform (${user.email})`,
        length: 20,
      });
      await pool.query('UPDATE users SET two_factor_secret = ? WHERE id = ?', [
        secret.base32,
        user.id,
      ]);
      qrDataUrl = await qrcode.toDataURL(secret.otpauth_url);
      otpauth_url = secret.otpauth_url;
      twoFactorRequired = true;
    } else if (user.two_factor_enabled) {
      twoFactorRequired = true;
    }

    await pool.query('UPDATE users SET last_login_at = NOW() WHERE id = ?', [user.id]);

    if (twoFactorRequired) {
      return res.json({
        two_factor_required: true,
        qr: qrDataUrl,
        otpauth_url,
        user,
        user_id: user.id,
      });
    }

    // Issue tokens
    const payload = { sub: user.id, role: user.role };
    const access = signAccessToken(payload);
    const refresh = await signRefreshToken(user.id);

    // Set refresh token in HTTP-only cookie
    res.cookie('refresh_token', refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
      path: '/api/auth/refresh',
    });

    // Log login
    await pool.query(
      `INSERT INTO user_logs (user_id, action, metadata, created_at)
       VALUES (?, 'login', JSON_OBJECT('role', ?), NOW())`,
      [user.id, user.role]
    );

    return res.json({
      access_token: access,
      expires_in: ACCESS_TTL_SECONDS,
      user,
      two_factor_required: false,
    });
  } catch (err) {
    next(err);
  }
}

// ----------------------
// VERIFY 2FA
// ----------------------
async function verify2fa(req, res, next) {
  try {
    const { token, user_id } = req.body;
    if (!token || !user_id)
      return res.status(400).json({ error: 'token and user_id required' });

    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [user_id]);
    const user = rows[0];
    if (!user || !user.two_factor_secret)
      return res.status(400).json({ error: '2FA not setup or not allowed' });

    const verified = speakeasy.totp.verify({
      secret: user.two_factor_secret,
      encoding: 'base32',
      token,
      window: 1,
    });

    if (!verified) return res.status(400).json({ error: 'Invalid TOTP' });

    await pool.query('UPDATE users SET two_factor_enabled = 1 WHERE id = ?', [user.id]);

    const access = signAccessToken({ sub: user.id, role: user.role });
    const refresh = await signRefreshToken(user.id);

    res.cookie('refresh_token', refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
      path: '/api/auth/refresh',
    });

    await pool.query(
      `INSERT INTO user_logs (user_id, action, metadata, created_at)
       VALUES (?, 'login', JSON_OBJECT('role', ?), NOW())`,
      [user.id, user.role]
    );

    return res.json({
      ok: true,
      access_token: access,
      user,
    });
  } catch (err) {
    next(err);
  }
}

// ----------------------
// REFRESH TOKENS
// ----------------------
async function refresh(req, res, next) {
  try {
    const refreshToken = req.cookies.refresh_token;
    if (!refreshToken) return res.status(401).json({ error: 'No refresh token provided' });

    let userId;
    try {
      userId = await verifyRefreshToken(refreshToken);
    } catch {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
    const user = rows[0];
    if (!user) return res.status(401).json({ error: 'User not found' });

    // Revoke old refresh token
    await revokeRefreshToken(userId);

    // Sign new tokens
    const access = signAccessToken({ sub: userId, role: user.role });
    const newRefresh = await signRefreshToken(userId);

    res.cookie('refresh_token', newRefresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
      path: '/api/auth/refresh',
    });

    return res.json({
      access_token: access,
      expires_in: ACCESS_TTL_SECONDS,
      user,
    });
  } catch (err) {
    next(err);
  }
}

// ----------------------
// LOGOUT
// ----------------------
async function logout(req, res, next) {
  try {
    const refreshToken = req.cookies.refresh_token;
    if (refreshToken) {
      try {
        const userId = await verifyRefreshToken(refreshToken);
        await revokeRefreshToken(userId);
      } catch {
        // ignore invalid token
      }
    }

    // Clear cookie
    res.clearCookie('refresh_token', { path: '/api/auth/refresh' });

    return res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

// ----------------------
// VERIFY ACCESS TOKEN
// ----------------------
async function verify(req, res, next) {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

    return res.json({ ok: true, user: req.user });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  login,
  verify2fa,
  refresh,
  logout,
  verify,
};
