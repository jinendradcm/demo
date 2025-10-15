const pool = require("../config/dbPool");

/**
 * Logs user search or export actions to search_logs
 * 
 * @param {object} opts
 * @param {number} opts.user_id - user.id
 * @param {string} opts.name - user.name
 * @param {string} opts.user_type - user role ('user', 'admin', 'super_admin')
 * @param {string} opts.action - e.g. 'SearchPeople', 'SearchCompanies', 'ExpandColumns'
 * @param {string} opts.description - text summary of the action
 * @param {boolean} [opts.has_file=false]
 * @param {string|null} [opts.file_path=null]
 */
exports.logSearchAction = async ({
  user_id,
  name,
  user_type,
  action,
  description,
  has_file = false,
  file_path = null
}) => {
  try {
    await pool.query(
      `INSERT INTO search_logs 
        (user_id, name, user_type, action, description, has_file, file_path)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [user_id, name, user_type, action, description, has_file, file_path]
    );
  } catch (err) {
    console.error("Search log insert failed:", err.message);
  }
};
