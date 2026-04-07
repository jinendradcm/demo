// controllers/userController.js
const db = require("../models");
const { Op } = require("sequelize");
const { Parser } = require("json2csv");
const fs = require("fs");
const path = require("path");
const sanitizeUser = require("../utils/sanitize-user");

/**
 * Search companies with filters (like Apollo.io)
 */
async function searchCompanies(req, res) {
  try {
    const { name, domain, industry, size, page = 1, limit = 20 } = req.query;

    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (domain) where.domain = { [Op.like]: `%${domain}%` };
    if (industry) where.industry = industry;
    if (size) where.size = size;

    const companies = await db.Company.findAndCountAll({
      where,
      limit: parseInt(limit, 10),
      offset: (page - 1) * limit,
      order: [["created_at", "DESC"]],
    });

    res.json({
      total: companies.count,
      page: parseInt(page, 10),
      data: companies.rows,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to search companies" });
  }
}

/**
 * Search users/contacts with filters
 */
async function searchUsers(req, res) {
  try {
    const { name, email, company_id, role, page = 1, limit = 20 } = req.query;

    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (company_id) where.company_id = company_id;
    if (role) where.role = role;

    const users = await db.User.scope("withSecrets").findAndCountAll({
      where,
      limit: parseInt(limit, 10),
      offset: (page - 1) * limit,
      order: [["created_at", "DESC"]],
    });

    res.json({
      total: users.count,
      page: parseInt(page, 10),
      data: users.rows.map((u) => u.toSafeJSON()),
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to search users" });
  }
}

/**
 * Export results (companies or users) to CSV
 */
async function exportData(req, res) {
  try {
    const { type, limit = process.env.EXPORT_LIMIT || 5000 } = req.query;

    let data;
    if (type === "companies") {
      data = await db.Company.findAll({
        limit: parseInt(limit, 10),
      });
    } else if (type === "users") {
      data = await db.User.findAll({
        limit: parseInt(limit, 10),
      });
    } else {
      return res.status(400).json({ error: "Invalid export type" });
    }

    const jsonData = data.map((d) => d.toJSON());
    const parser = new Parser();
    const csv = parser.parse(jsonData);

    // save export log
    await db.ExportLog.create({
      user_id: req.user.id,
      export_type: type,
      row_count: data.length,
    });

    const filename = `${type}-export-${Date.now()}.csv`;
    const filePath = path.join(__dirname, "../tmp", filename);
    fs.writeFileSync(filePath, csv);

    res.download(filePath, filename, () => {
      fs.unlinkSync(filePath); // cleanup
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to export data" });
  }
}

/**
 * Get current user profile
 */
async function getProfile(req, res) {
  res.json(req.user);
}

/**
 * Update current user profile
 */
async function updateProfile(req, res) {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    req.user.name = name;
    await req.user.save();

    res.json({
      message: "Profile updated successfully",
      user: sanitizeUser(req.user),
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to update profile" });
  }
}

module.exports = {
  searchCompanies,
  searchUsers,
  exportData,
  getProfile,
  updateProfile,
};
