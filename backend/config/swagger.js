// swagger.js
const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0", // OpenAPI version
    info: {
      title: "appolo-like project API Documentation",
      version: "1.0.0",
      description: "API documentation for appolo-like project using Swagger",
      contact: {
        name: "Jinendra Kumar N D",
        email: "jinendra.dcm@gmail.com",
      },
    },
    servers: [
      {
        url: process.env.SWAGGER_BASE_URL || 'http://localhost:5000/api',
        description: 'Local server (change SWAGGER_BASE_URL in production)',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Provide access token in Authorization header as: Bearer <token>',
        },
        refreshTokenCookie: {
          type: 'apiKey',
          in: 'cookie',
          name: 'refresh_token',
          description:
            'Refresh token stored in an HttpOnly cookie named `refresh_token` at path `/api/auth/refresh`.',
        },
        csrfTokenHeader: {
          type: 'apiKey',
          in: 'header',
          name: 'X-CSRF-Token',
          description: 'CSRF token required for stateful/protected endpoints. Fetch from GET /auth/csrf-token',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            email: { type: 'string', example: 'admin@example.com' },
            role: { type: 'string', example: 'superadmin' },
            is_active: { type: 'boolean', example: true },
            two_factor_enabled: { type: 'boolean', example: false },
            last_login_at: { type: 'string', format: 'date-time', example: '2025-10-07T12:34:56Z' },
            created_at: { type: 'string', format: 'date-time', example: '2024-01-01T00:00:00Z' },
            updated_at: { type: 'string', format: 'date-time', example: '2024-01-02T00:00:00Z' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', format: 'password' },
          },
          example: { email: 'admin@example.com', password: 'password123' },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            access_token: { type: 'string', example: 'eyJhbGciOi...' },
            expires_in: { type: 'integer', example: 3600 },
            two_factor_required: { type: 'boolean', example: false },
            qr: { type: 'string', nullable: true, example: 'data:image/png;base64,...' },
            otpauth_url: { type: 'string', nullable: true, example: 'otpauth://totp/...' },
            user: { $ref: '#/components/schemas/User' },
            user_id: { type: 'integer', example: 1 },
          },
        },
        Verify2FARequest: {
          type: 'object',
          required: ['user_id', 'token'],
          properties: {
            user_id: { type: 'integer' },
            token: { type: 'string', description: 'TOTP token (6 digits)' },
          },
          example: { user_id: 1, token: '123456' },
        },
        Verify2FAResponse: {
          type: 'object',
          properties: {
            ok: { type: 'boolean', example: true },
            access_token: { type: 'string', example: 'eyJhbGciOi...' },
            user: { $ref: '#/components/schemas/User' },
          },
        },
        RefreshResponse: {
          type: 'object',
          properties: {
            access_token: { type: 'string' },
            expires_in: { type: 'integer' },
            user: { $ref: '#/components/schemas/User' },
          },
        },
        CsrfTokenResponse: {
          type: 'object',
          properties: {
            csrfToken: { type: 'string', example: 'abcd1234_csrf_token' },
          },
        },
        GenericOk: {
          type: 'object',
          properties: {
            ok: { type: 'boolean', example: true },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Invalid credentials' },
            code: { type: 'string', example: 'INVALID_CREDENTIALS' },
            details: { type: 'object', nullable: true },
          },
        },
      },
      responses: {
        // Generic
        BadRequest: {
          description: 'Bad Request',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } },
        },
        Unauthorized: {
          description: 'Unauthorized',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } },
        },
        Forbidden: {
          description: 'Forbidden',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } },
        },
        ServerError: {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } },
        },

        // Login-specific
        LoginMissingCredentials: {
          description: 'Missing email or password',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                missing: {
                  summary: 'Missing fields',
                  value: { error: 'email & password required', code: 'MISSING_CREDENTIALS' },
                },
              },
            },
          },
        },
        LoginInvalidCredentials: {
          description: 'Invalid email or password',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                invalid: {
                  summary: 'Invalid credentials',
                  value: { error: 'Invalid credentials', code: 'INVALID_CREDENTIALS' },
                },
              },
            },
          },
        },
        LoginAccountDisabled: {
          description: 'Account is disabled',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                disabled: {
                  summary: 'Account disabled',
                  value: { error: 'Account disabled', code: 'ACCOUNT_DISABLED' },
                },
              },
            },
          },
        },

        // 2FA-specific
        TwoFAMissingOrNotAllowed: {
          description: 'Missing token or user_id OR 2FA not setup/allowed',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                missing: {
                  summary: 'Missing token or user_id',
                  value: { error: 'token and user_id required', code: 'MISSING_2FA_PARAMS' },
                },
                not_setup: {
                  summary: '2FA not setup',
                  value: { error: '2FA not setup or not allowed', code: '2FA_NOT_SETUP' },
                },
              },
            },
          },
        },
        TwoFAInvalidTOTP: {
          description: 'Invalid TOTP token',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                invalid: {
                  summary: 'Invalid TOTP',
                  value: { error: 'Invalid TOTP', code: 'INVALID_TOTP' },
                },
              },
            },
          },
        },

        // Refresh-specific
        RefreshNoToken: {
          description: 'No refresh token cookie provided',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                no_cookie: {
                  summary: 'No refresh cookie',
                  value: { error: 'No refresh token provided', code: 'NO_REFRESH_TOKEN' },
                },
              },
            },
          },
        },
        RefreshInvalidToken: {
          description: 'Provided refresh token is invalid/expired',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                invalid: {
                  summary: 'Invalid refresh token',
                  value: { error: 'Invalid refresh token', code: 'INVALID_REFRESH_TOKEN' },
                },
              },
            },
          },
        },
        RefreshUserNotFound: {
          description: 'Refresh token validated but user record not found',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                not_found: {
                  summary: 'User not found',
                  value: { error: 'User not found', code: 'USER_NOT_FOUND' },
                },
              },
            },
          },
        },

        // Protected route errors (logout/verify)
        ProtectedUnauthorized: {
          description: 'Access token not provided or invalid',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                unauthorized: {
                  summary: 'Unauthorized',
                  value: { error: 'Unauthorized', code: 'UNAUTHORIZED' },
                },
              },
            },
          },
        },
        ProtectedForbidden: {
          description: 'Authenticated but insufficient rights / account disabled',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
              examples: {
                forbidden: {
                  summary: 'Forbidden',
                  value: { error: 'Forbidden', code: 'FORBIDDEN' },
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
    // ---------------- Contact CSV Row ----------------
    ContactRow: {
      type: "object",
      required: ["email", "first_name", "last_name"],
      properties: {
        first_name: {
          type: "string",
          example: "Alice",
          description: "First name of the contact",
        },
        last_name: {
          type: "string",
          example: "Johnson",
          description: "Last name of the contact",
        },
        email: {
          type: "string",
          format: "email",
          example: "alice.johnson@example.com",
          description: "Contact’s primary email address (unique identifier)",
        },
        job_title: {
          type: "string",
          example: "Marketing Manager",
          description: "Professional title of the contact",
        },
        phone: {
          type: "string",
          example: "+1-202-555-0147",
          description: "Contact phone number (optional)",
        },
        linkedin_url: {
          type: "string",
          example: "https://www.linkedin.com/in/alicejohnson/",
          description: "LinkedIn profile link (optional)",
        },
        company_name: {
          type: "string",
          example: "Apollo Inc.",
          description: "Name of the company the contact is associated with",
        },
        industry: {
          type: "string",
          example: "Information Technology",
          description: "Industry of the company",
        },
        country: {
          type: "string",
          example: "United States",
          description: "Country of the contact or company",
        },
        website: {
          type: "string",
          example: "https://apollo.io",
          description: "Company website (optional)",
        },
        last_verified: {
          type: "string",
          format: "date",
          example: "2025-10-07",
          description: "Date when the contact data was last verified",
        },
      },
    },

    // ---------------- Company CSV Row ----------------
    CompanyRow: {
      type: "object",
      required: ["name", "website"],
      properties: {
        name: {
          type: "string",
          example: "Apollo Technologies Pvt Ltd",
          description: "Full name of the company",
        },
        domain: {
          type: "string",
          example: "apollo.io",
          description: "Company’s primary domain (used as unique identifier)",
        },
        website: {
          type: "string",
          example: "https://apollo.io",
          description: "Official company website",
        },
        industry: {
          type: "string",
          example: "Software Development",
          description: "Industry classification of the company",
        },
        size: {
          type: "string",
          example: "51–200",
          description: "Company size bracket",
        },
        country: {
          type: "string",
          example: "India",
          description: "Country where the company is located",
        },
        linkedin_url: {
          type: "string",
          example: "https://www.linkedin.com/company/apollo-io/",
          description: "LinkedIn company profile",
        },
        founded_year: {
          type: "integer",
          example: 2012,
          description: "Year the company was founded",
        },
        revenue_range: {
          type: "string",
          example: "$10M–$50M",
          description: "Estimated annual revenue range",
        },
        last_verified: {
          type: "string",
          format: "date",
          example: "2025-10-06",
          description: "Date when company data was last verified",
        },
      },
    },
        UploadLog: {
          type: "object",
          properties: {
            id: { type: "integer" },
            file_name: { type: "string" },
            upload_type: { type: "string" },
            action_type: { type: "string" },
            status: { type: "string" },
            total_records: { type: "integer" },
            valid_records: { type: "integer" },
            duplicate_records: { type: "integer" },
            started_at: { type: "string", format: "date-time" },
            completed_at: { type: "string", format: "date-time" },
          },
        },
        Stats: {
          type: "object",
          properties: {
            total_companies: { type: "integer" },
            total_contacts: { type: "integer" },
            total_industries: { type: "integer" },
            total_countries: { type: "integer" },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  
  apis: ['./routes/*.js', './controllers/*.js'],
};




const swaggerSpec = swaggerJsDoc(options);

function swaggerDocs(app, routePath = '/api-docs') {
  app.use(routePath, swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));

  app.get(`${routePath}.json`, (req, res) => res.json(swaggerSpec));

  console.log(`✅ Swagger docs available at: ${routePath}`);
}

module.exports = swaggerDocs;
