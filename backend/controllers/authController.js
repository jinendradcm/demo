// const speakeasy = require('speakeasy');
// const qrcode = require('qrcode');
// const pool = require('../config/dbPool'); 
// const { comparePassword } = require('../utils/crypto');
// const {
//   signAccessToken,
//   signRefreshToken,
//   verifyRefreshToken,
//   revokeRefreshToken,
//   ACCESS_TTL_SECONDS,
// } = require('../utils/jwt');

// // ----------------------
// // LOGIN
// // ----------------------
// async function login(req, res, next) {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password)
//       return res.status(400).json({ error: 'email & password required' });

//     const [rows] = await pool.query(
//       'SELECT * FROM users WHERE email = ? LIMIT 1',
//       [email]
//     );
//     const user = rows[0];
//     if (!user) return res.status(401).json({ error: 'Invalid credentials' });

//     const passwordCheck = await comparePassword(password, user.password_hash);
//     if (!passwordCheck) return res.status(401).json({ error: 'Invalid credentials' });

//     if (!user.is_active) return res.status(403).json({ error: 'Account disabled' });

//     let twoFactorRequired = false;
//     let qrDataUrl = null;
//     let otpauth_url = null;

//     // 2FA Setup for Admin/Superadmin
//     if ((user.role === 'superadmin' || user.role === 'admin') && !user.two_factor_enabled) {
//       const secret = speakeasy.generateSecret({
//         name: `ApolloPlatform (${user.email})`,
//         length: 20,
//       });
//       await pool.query('UPDATE users SET two_factor_secret = ? WHERE id = ?', [
//         secret.base32,
//         user.id,
//       ]);
//       qrDataUrl = await qrcode.toDataURL(secret.otpauth_url);
//       otpauth_url = secret.otpauth_url;
//       twoFactorRequired = true;
//     } else if (user.two_factor_enabled) {
//       twoFactorRequired = true;
//     }

//     await pool.query('UPDATE users SET last_login_at = NOW() WHERE id = ?', [user.id]);

//     if (twoFactorRequired) {
//       return res.json({
//         two_factor_required: true,
//         qr: qrDataUrl,
//         otpauth_url,
//         user,
//         user_id: user.id,
//       });
//     }

//     // Issue tokens
//     const payload = { sub: user.id, role: user.role };
//     const access = signAccessToken(payload);
//     const refresh = await signRefreshToken(user.id);

//     // Set refresh token in HTTP-only cookie
//     res.cookie('refresh_token', refresh, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
//       path: '/api/auth/refresh',
//     });

//     // Log login
//     await pool.query(
//       `INSERT INTO user_logs (user_id, action, metadata, created_at)
//        VALUES (?, 'login', JSON_OBJECT('role', ?), NOW())`,
//       [user.id, user.role]
//     );

//     return res.json({
//       access_token: access,
//       expires_in: ACCESS_TTL_SECONDS,
//       user,
//       two_factor_required: false,
//     });
//   } catch (err) {
//     next(err);
//   }
// }

// // ----------------------
// // VERIFY 2FA
// // ----------------------
// async function verify2fa(req, res, next) {
//   try {
//     const { token, user_id } = req.body;
//     if (!token || !user_id)
//       return res.status(400).json({ error: 'token and user_id required' });

//     const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [user_id]);
//     const user = rows[0];
//     if (!user || !user.two_factor_secret)
//       return res.status(400).json({ error: '2FA not setup or not allowed' });

//     const verified = speakeasy.totp.verify({
//       secret: user.two_factor_secret,
//       encoding: 'base32',
//       token,
//       window: 1,
//     });

//     if (!verified) return res.status(400).json({ error: 'Invalid TOTP' });

//     await pool.query('UPDATE users SET two_factor_enabled = 1 WHERE id = ?', [user.id]);

//     const access = signAccessToken({ sub: user.id, role: user.role });
//     const refresh = await signRefreshToken(user.id);

//     res.cookie('refresh_token', refresh, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
//       path: '/api/auth/refresh',
//     });

//     await pool.query(
//       `INSERT INTO user_logs (user_id, action, metadata, created_at)
//        VALUES (?, 'login', JSON_OBJECT('role', ?), NOW())`,
//       [user.id, user.role]
//     );

//     return res.json({
//       ok: true,
//       access_token: access,
//       user,
//     });
//   } catch (err) {
//     next(err);
//   }
// }

// // ----------------------
// // REFRESH TOKENS
// // ----------------------
// async function refresh(req, res, next) {
//   try {
//     const refreshToken = req.cookies.refresh_token;
//     if (!refreshToken) return res.status(401).json({ error: 'No refresh token provided' });

//     let userId;
//     try {
//       userId = await verifyRefreshToken(refreshToken);
//     } catch {
//       return res.status(401).json({ error: 'Invalid refresh token' });
//     }

//     const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
//     const user = rows[0];
//     if (!user) return res.status(401).json({ error: 'User not found' });

//     // Revoke old refresh token
//     await revokeRefreshToken(userId);

//     // Sign new tokens
//     const access = signAccessToken({ sub: userId, role: user.role });
//     const newRefresh = await signRefreshToken(userId);

//     res.cookie('refresh_token', newRefresh, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
//       path: '/api/auth/refresh',
//     });

//     return res.json({
//       access_token: access,
//       expires_in: ACCESS_TTL_SECONDS,
//       user,
//     });
//   } catch (err) {
//     next(err);
//   }
// }

// // ----------------------
// // LOGOUT
// // ----------------------
// async function logout(req, res, next) {
//   try {
//     const refreshToken = req.cookies.refresh_token;
//     if (refreshToken) {
//       try {
//         const userId = await verifyRefreshToken(refreshToken);
//         await revokeRefreshToken(userId);
//       } catch {
//         // ignore invalid token
//       }
//     }

//     // Clear cookie
//     res.clearCookie('refresh_token', { path: '/api/auth/refresh' });

//     return res.json({ ok: true });
//   } catch (err) {
//     next(err);
//   }
// }

// // ----------------------
// // VERIFY ACCESS TOKEN
// // ----------------------
// async function verify(req, res, next) {
//   try {
//     if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

//     return res.json({ ok: true, user: req.user });
//   } catch (err) {
//     next(err);
//   }
// }
// module.exports = {
//   login,
//   verify2fa,
//   refresh,
//   logout,
//   verify,
// };


const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const pool = require('../config/dbPool');
const { comparePassword,hashPassword } = require('../utils/crypto');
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

    const [rows] = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
    const user = rows[0];
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const passwordCheck = await comparePassword(password, user.password_hash);
    if (!passwordCheck) return res.status(401).json({ error: 'Invalid credentials' });

    if (!user.is_active) return res.status(403).json({ error: 'Account disabled' });

    let twoFactorRequired = false;
    let qrDataUrl = null;
    let otpauth_url = null;

    // -------------- 2FA SETUP LOGIC --------------
    if ((user.role === 'superadmin' || user.role === 'admin')) {
      // Admins/Superadmins MUST have 2FA
      if (!user.two_factor_enabled) {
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
      }

      twoFactorRequired = true;
    } 
    else if (user.role === 'user' && user.two_factor_enabled) {
      // Normal users: 2FA only if they manually enabled it
      twoFactorRequired = true;
    }

    // Update last login timestamp
    await pool.query('UPDATE users SET last_login_at = NOW() WHERE id = ?', [user.id]);

    if (twoFactorRequired) {
      return res.json({
        two_factor_required: true,
        qr: qrDataUrl, // will be null for already-enabled users
        otpauth_url,
        user_id: user.id,
        role: user.role,
      });
    }

    // Issue tokens (no 2FA)
    const payload = { sub: user.id, role: user.role };
    const access = signAccessToken(payload);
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

    // Mark 2FA enabled if not already
    if (!user.two_factor_enabled) {
      await pool.query('UPDATE users SET two_factor_enabled = 1 WHERE id = ?', [user.id]);
    }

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

    await revokeRefreshToken(userId);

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

// ----------------------
// SETUP (GENERATE QR) FOR MANUAL ENABLE
// ----------------------
async function setup2fa(req, res, next) {
  try {
    const userId = req.user?.id; // assuming JWT middleware sets req.user
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
    const user = rows[0];
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (user.two_factor_enabled)
      return res.status(400).json({ error: '2FA already enabled' });

    const secret = speakeasy.generateSecret({
      name: `ApolloPlatform (${user.email})`,
      length: 20,
    });

    await pool.query('UPDATE users SET two_factor_secret = ? WHERE id = ?', [
      secret.base32,
      userId,
    ]);

    const qrDataUrl = await qrcode.toDataURL(secret.otpauth_url);

    return res.json({
      qr: qrDataUrl,
      otpauth_url: secret.otpauth_url,
      message: 'Scan this QR in your authenticator app',
    });
  } catch (err) {
    next(err);
  }
}

// ----------------------
// DISABLE 2FA
// ----------------------
async function disable2fa(req, res, next) {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
    const user = rows[0];
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (!user.two_factor_enabled)
      return res.status(400).json({ error: '2FA is not enabled' });

    await pool.query(
      'UPDATE users SET two_factor_enabled = 0, two_factor_secret = NULL WHERE id = ?',
      [userId]
    );

    return res.json({ ok: true, message: '2FA disabled successfully' });
  } catch (err) {
    next(err);
  }
}

 

// ----------------------
// CHANGE PASSWORD (LOGGED-IN USER)
// ----------------------
async function changePassword(req, res, next) {
  try {
    const userId = req.user?.id; // JWT middleware must set req.user
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const { oldPassword, newPassword, confirmNewPassword } = req.body;
    if (!oldPassword || !newPassword || !confirmNewPassword)
      return res.status(400).json({ error: 'All fields are required' });

    if (newPassword !== confirmNewPassword)
      return res.status(400).json({ error: 'New passwords do not match' });

    const [rows] = await pool.query('SELECT password_hash FROM users WHERE id = ?', [userId]);
    const user = rows[0];
    if (!user) return res.status(404).json({ error: 'User not found' });

    const validOld = await comparePassword(oldPassword, user.password_hash);
    if (!validOld) return res.status(400).json({ error: 'Old password is incorrect' });

    const hashedNew = await hashPassword(newPassword);
    await pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [hashedNew, userId]);

    await pool.query(
      `INSERT INTO user_logs (user_id, action, metadata, created_at)
       VALUES (?, 'password_change', JSON_OBJECT('by','self'), NOW())`,
      [userId]
    );

    return res.json({ ok: true, message: 'Password changed successfully' });
  } catch (err) {
    next(err);
  }
}


module.exports = {
  login,
  changePassword,
  verify2fa,
  setup2fa,
  disable2fa,
  refresh,
  logout,
  verify,
};

