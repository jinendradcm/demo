const express = require('express');
const router = express.Router();
const csrf = require('csurf');
const csrfProtection = csrf({
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  },
});
const authCtrl = require('../controllers/authController');
const { requireAuth } = require('../middlewares/authMiddleware');

// CSRF token endpoint
router.get('/csrf-token', csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// Public routes (CSRF not required)
router.post('/login', authCtrl.login);
router.post('/refresh', authCtrl.refresh); // token read from cookie
router.post('/2fa/verify', authCtrl.verify2fa);

// Protected routes (CSRF required)
router.post('/logout', requireAuth, csrfProtection, authCtrl.logout);
router.get('/verify', requireAuth, csrfProtection, authCtrl.verify);

router.post('/2fa/setup', requireAuth, csrfProtection, authCtrl.setup2fa);   // Generate QR
router.post('/2fa/disable', requireAuth, csrfProtection, authCtrl.disable2fa); // Disable 2FA

router.post('/password/change', requireAuth, csrfProtection, authCtrl.changePassword);

module.exports = router;

/**
 * @swagger
 * tags:
 *   - name: Auth
 *     description: Authentication and authorization endpoints (login, 2FA, refresh, logout, verify)
 */

/**
 * @swagger
 * /auth/csrf-token:
 *   get:
 *     summary: Get a CSRF token (for cookie-based CSRF protection)
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Returns a CSRF token to be used in X-CSRF-Token header for state-changing requests.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CsrfTokenResponse'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */ 

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Authenticate user (login); issues access token and sets refresh cookie.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful. Access token returned in body; refresh token set as HttpOnly cookie.
 *         headers:
 *           Set-Cookie:
 *             description: The server sets an HttpOnly cookie named `refresh_token` (path=/api/auth/refresh).
 *             schema:
 *               type: string
 *               example: "refresh_token=eyJ...; HttpOnly; Path=/api/auth/refresh; SameSite=None; Secure"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       400:
 *         $ref: '#/components/responses/LoginMissingCredentials'
 *       401:
 *         $ref: '#/components/responses/LoginInvalidCredentials'
 *       403:
 *         $ref: '#/components/responses/LoginAccountDisabled'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */ 


/**
 * @swagger
 * /auth/2fa/verify:
 *   post:
 *     summary: Verify 2FA TOTP token and enable 2FA for admin/superadmin during first-setup flow
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Verify2FARequest'
 *     responses:
 *       200:
 *         description: 2FA verified and tokens issued. Access token returned and refresh cookie set.
 *         headers:
 *           Set-Cookie:
 *             description: Refresh token cookie (HttpOnly) will be set.
 *             schema:
 *               type: string
 *               example: "refresh_token=eyJ...; HttpOnly; Path=/api/auth/refresh; SameSite=None; Secure"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Verify2FAResponse'
 *       400:
 *         description: TOTP missing, not allowed, or invalid.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               missing_or_not_allowed:
 *                 summary: Missing TOTP or 2FA not allowed
 *                 value:
 *                   error: "Missing TOTP or 2FA not allowed"
 *                   code: "TOTP_MISSING_OR_NOT_ALLOWED"
 *               invalid_totp:
 *                 summary: Invalid TOTP
 *                 value:
 *                   error: "Invalid TOTP code"
 *                   code: "INVALID_TOTP"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */


/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Refresh access token using refresh_token cookie
 *     tags: [Auth]
 *     security:
 *       - refreshTokenCookie: []
 *     description: |
 *       This endpoint reads the `refresh_token` cookie (HttpOnly) at path `/api/auth/refresh`.
 *       On success, it revokes the old refresh token, issues a new refresh cookie and returns a new access token.
 *     responses:
 *       200:
 *         description: New access token issued and new refresh cookie set.
 *         headers:
 *           Set-Cookie:
 *             description: New refresh token cookie set by server.
 *             schema:
 *               type: string
 *               example: "refresh_token=eyJ...; HttpOnly; Path=/api/auth/refresh; SameSite=None; Secure"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RefreshResponse'
 *       401:
 *         description: Missing or invalid refresh token or user not found.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               no_cookie:
 *                 summary: No refresh token cookie
 *                 value: { error: 'No refresh token provided', code: 'NO_REFRESH_TOKEN' }
 *               invalid:
 *                 summary: Invalid refresh token
 *                 value: { error: 'Invalid refresh token', code: 'INVALID_REFRESH_TOKEN' }
 *               user_not_found:
 *                 summary: User not found
 *                 value: { error: 'User not found', code: 'USER_NOT_FOUND' }
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */ 

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout user and revoke refresh token (clear cookie)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *       - csrfTokenHeader: []
 *     parameters:
 *       - in: header
 *         name: X-CSRF-Token
 *         required: true
 *         schema:
 *           type: string
 *         description: CSRF token obtained from GET /auth/csrf-token
 *     responses:
 *       200:
 *         description: Logged out — refresh cookie cleared, tokens revoked.
 *         headers:
 *           Set-Cookie:
 *             description: Cookie cleared by server (Path=/api/auth/refresh)
 *             schema:
 *               type: string
 *               example: "refresh_token=; Max-Age=0; Path=/api/auth/refresh; HttpOnly"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GenericOk'
 *       401:
 *         $ref: '#/components/responses/ProtectedUnauthorized'
 *       403:
 *         $ref: '#/components/responses/ProtectedForbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */ 

/**
 * @swagger
 * /auth/verify:
 *   get:
 *     summary: Verify access token and return user info
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *       - csrfTokenHeader: []
 *     parameters:
 *       - in: header
 *         name: X-CSRF-Token
 *         required: true
 *         schema:
 *           type: string
 *         description: CSRF token obtained from GET /auth/csrf-token
 *     responses:
 *       200:
 *         description: Token valid; returns user info
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       401:
 *         $ref: '#/components/responses/ProtectedUnauthorized'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */