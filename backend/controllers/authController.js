const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const { findByEmail, findById } = require('../services/userService');
const { comparePassword, hashPassword } = require('../utils/crypto');
const {
    signAccessToken,
    signRefreshToken,
    verifyRefreshToken,
    revokeRefreshToken,
    ACCESS_TTL_SECONDS,
} = require('../utils/jwt');
const { User } = require('../models');

// Login function
async function login(req, res, next) {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ error: 'email & password required' });

        const user = await findByEmail(email);
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        const passwordCheck = await comparePassword(password, user.password_hash);
        if (!passwordCheck) return res.status(401).json({ error: 'Invalid credentials' });

        if (!user.is_active) return res.status(403).json({ error: 'Account disabled' });

        const dbUser = await User.scope('withSecrets').findByPk(user.id);

        // 🔹 Enforce first-login password change
        if (dbUser.must_change_password) {
            return res.json({
                must_change_password: true,
                message: 'You must change your password before continuing',
                user_id: dbUser.id,
            });
        }

        // 🔹 Superadmin/Admin: must enable 2FA
        if (['superadmin', 'admin'].includes(dbUser.role)) {
            let qrDataUrl = null;
            let otpauth_url = null;

            if (!dbUser.two_factor_secret) {
                const secret = speakeasy.generateSecret({
                    name: `ApolloPlatform (${dbUser.email})`,
                    length: 20,
                });
                dbUser.two_factor_secret = secret.base32;
                await dbUser.save();

                qrDataUrl = await qrcode.toDataURL(secret.otpauth_url);
                otpauth_url = secret.otpauth_url;
            }

            return res.json({
                two_factor_required: true,
                qr: qrDataUrl,
                otpauth_url,
                user: dbUser.toSafeJSON(),
                user_id: dbUser.id,
            });
        }

        // 🔹 Normal users with optional 2FA
        if (dbUser.two_factor_enabled) {
            return res.json({
                two_factor_required: true,
                user: dbUser.toSafeJSON(),
                user_id: dbUser.id,
            });
        }

        // 🔹 No 2FA — issue tokens directly
        const payload = { sub: dbUser.id, role: dbUser.role };
        const access = signAccessToken(payload);
        const refresh = await signRefreshToken(dbUser.id);

        dbUser.last_login_at = new Date();
        await dbUser.save();

        return res.json({
            access_token: access,
            refresh_token: refresh,
            expires_in: ACCESS_TTL_SECONDS,
            user: dbUser.toSafeJSON(),
            two_factor_required: false,
        });
    } catch (err) {
        next(err);
    }
}

// Change password (first login)
async function changePassword(req, res, next) {
    try {
        const { user_id, new_password } = req.body;
        if (!user_id || !new_password)
            return res.status(400).json({ error: 'user_id & new_password required' });

        const user = await User.findByPk(user_id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        user.password_hash = await hashPassword(new_password);
        user.must_change_password = false; // ✅ First-login password updated
        await user.save();

        return res.json({ ok: true, message: 'Password changed successfully' });
    } catch (err) {
        next(err);
    }
}

// Verify 2FA for superadmin/admin and optional 2FA users
async function verify2fa(req, res, next) {
    try {
        const { token, user_id } = req.body;
        if (!token || !user_id)
            return res.status(400).json({ error: 'token and user_id required' });

        const dbUser = await User.scope('withSecrets').findByPk(user_id);
        if (!dbUser || !dbUser.two_factor_secret)
            return res.status(400).json({ error: '2FA not setup or not allowed' });

        const verified = speakeasy.totp.verify({
            secret: dbUser.two_factor_secret,
            encoding: 'base32',
            token,
            window: 1,
        });

        if (!verified) return res.status(400).json({ error: 'Invalid TOTP' });

        dbUser.two_factor_enabled = true;
        await dbUser.save();

        const access = signAccessToken({ sub: dbUser.id, role: dbUser.role });
        const refresh = await signRefreshToken(dbUser.id);

        return res.json({
            ok: true,
            tokens: { access_token: access, refresh_token: refresh },
            user: dbUser.toSafeJSON(),
        });
    } catch (err) {
        next(err);
    }
}

// Refresh tokens
async function refresh(req, res, next) {
    try {
        const { refresh_token } = req.body;
        if (!refresh_token) return res.status(400).json({ error: 'refresh_token required' });

        let userId;
        try {
            userId = await verifyRefreshToken(refresh_token);
        } catch {
            return res.status(401).json({ error: 'Invalid refresh token' });
        }

        const user = await findById(userId);
        if (!user) return res.status(401).json({ error: 'User not found' });

        await revokeRefreshToken(userId);
        const newRefresh = await signRefreshToken(userId);
        const access = signAccessToken({ sub: userId, role: user.role });

        return res.json({
            access_token: access,
            refresh_token: newRefresh,
            expires_in: ACCESS_TTL_SECONDS,
            user: user.toSafeJSON(),
        });
    } catch (err) {
        next(err);
    }
}

// Logout
async function logout(req, res, next) {
    try {
        const { refresh_token } = req.body;
        if (!refresh_token) return res.status(400).json({ error: 'refresh_token required' });

        let userId;
        try {
            userId = await verifyRefreshToken(refresh_token);
        } catch {
            return res.json({ ok: true });
        }

        await revokeRefreshToken(userId);
        return res.json({ ok: true });
    } catch (err) {
        next(err);
    }
}

// Verify JWT access token
async function verify(req, res, next) {
    try {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

        return res.json({
            ok: true,
            user: req.user,
        });
    } catch (err) {
        next(err);
    }
}

module.exports = {
    login,
    changePassword,
    refresh,
    logout,
    verify2fa,
    verify,
};