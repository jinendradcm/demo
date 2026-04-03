// seed/superAdminSeeder.js
const db = require("../models");
const { hashPassword } = require("../utils/crypto");

async function seedDefaultAccounts() {
  const defaults = [
    {
      name: process.env.SUPERADMIN_NAME,
      email: process.env.SUPERADMIN_EMAIL,
      password: process.env.SUPERADMIN_PASSWORD,
      role: "superadmin",
    },
    {
      name: process.env.SUPERADMIN2_NAME,
      email: process.env.SUPERADMIN2_EMAIL,
      password: process.env.SUPERADMIN2_PASSWORD,
      role: "superadmin",
    },
    {
      name: process.env.SUPERADMIN3_NAME,
      email: process.env.SUPERADMIN3_EMAIL,
      password: process.env.SUPERADMIN3_PASSWORD,
      role: "superadmin",
    },
    {
      name: process.env.SUPERADMIN4_NAME,
      email: process.env.SUPERADMIN4_EMAIL,
      password: process.env.SUPERADMIN4_PASSWORD,
      role: "superadmin",
    },
    {
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: "admin",
    },
    {
      name: process.env.USER_NAME,
      email: process.env.USER_EMAIL,
      password: process.env.USER_PASSWORD,
      role: "user",
    },
  ];

  for (const acc of defaults) {
    if (!acc.email || !acc.password) continue; // skip if not set in env

    let user = await db.User.findOne({ where: { email: acc.email } });
    if (!user) {
      const password_hash = await hashPassword(acc.password);
      user = await db.User.create({
        name: acc.name,
        email: acc.email,
        password_hash,
        role: acc.role,
        is_active: true,
        must_change_password: acc.role === "superadmin", // superadmin must reset
      });
      console.log(`✅ Seeded ${acc.role}: ${acc.email}`);
    } else {
      console.log(`ℹ️ ${acc.role} already exists: ${acc.email}`);
    }
  }
}

module.exports = { seedDefaultAccounts };
