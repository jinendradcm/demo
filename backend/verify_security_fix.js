const sanitizeUser = require('./utils/sanitize-user');

const mockUser = {
  id: 1,
  name: 'Test User',
  email: 'test@example.com',
  password_hash: '$argon2id$v=19$m=65536,t=3,p=4$somehash',
  two_factor_secret: 'ABCDEF123456',
  two_factor_temp_secret: 'TEMP123',
  role: 'admin',
  is_active: 1,
  must_change_password: 0,
  last_login_at: new Date(),
  created_at: new Date(),
  updated_at: new Date()
};

console.log('--- Original User Object ---');
console.log(mockUser);

const sanitized = sanitizeUser(mockUser);

console.log('\n--- Sanitized User Object ---');
console.log(sanitized);

const sensitiveFields = ['password_hash', 'two_factor_secret', 'two_factor_temp_secret'];
const leaked = sensitiveFields.filter(field => field in sanitized);

if (leaked.length > 0) {
  console.error(`\n❌ SECURITY FAILURE: The following sensitive fields were NOT sanitized: ${leaked.join(', ')}`);
  process.exit(1);
} else {
  console.log('\n✅ SECURITY SUCCESS: All sensitive fields were successfully sanitized!');
}

// Test mandatory fields presence
const mandatoryFields = ['id', 'name', 'email', 'role', 'is_active'];
const missing = mandatoryFields.filter(field => !(field in sanitized));

if (missing.length > 0) {
  console.error(`\n❌ FUNCTIONAL FAILURE: The following mandatory fields are missing: ${missing.join(', ')}`);
  process.exit(1);
} else {
  console.log('✅ FUNCTIONAL SUCCESS: All mandatory fields are present.');
  process.exit(0);
}
