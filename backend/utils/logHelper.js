const pool = require('../config/dbPool');

/**
 * Centralized utility for creating and updating activity logs.
 */
const logActivity = async ({
  userId,
  fileName,
  fileType,
  uploadType,
  actionType,
  status,
  filePath,
  relatedId,
  relatedType,
  eventType,
  totalRecords,
  validRecords,
  duplicateRecords,
  errorMessage,
  message
}) => {
  try {
    const [result] = await pool.query(
      `INSERT INTO activity_logs 
        (user_id, file_name, file_type, upload_type, action_type, status, file_path, related_id, related_type, event_type, total_records, valid_records, duplicate_records, error_message, message, started_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        userId || 0,
        fileName || null,
        fileType || null,
        uploadType || null,
        actionType || 'insert',
        status || 'processing',
        filePath || null,
        relatedId || null,
        relatedType || null,
        eventType || 'started',
        totalRecords || 0,
        validRecords || 0,
        duplicateRecords || 0,
        errorMessage || null,
        message || null
      ]
    );
    return result.insertId;
  } catch (err) {
    console.error('[logActivity Error]:', err.message);
    return null;
  }
};

const updateActivityLog = async (logId, updates) => {
  if (!logId) return;

  const fields = Object.keys(updates);
  if (fields.length === 0) return;

  const setClause = fields.map(field => `${field} = ?`).join(', ');
  const values = Object.values(updates);

  try {
    // Add completed_at if status is changed to finished states
    let finalSetClause = setClause;
    if (updates.status === 'completed' || updates.status === 'failed') {
      finalSetClause += ', completed_at = NOW()';
    }

    await pool.query(
      `UPDATE activity_logs SET ${finalSetClause} WHERE id = ?`,
      [...values, logId]
    );
  } catch (err) {
    console.error('[updateActivityLog Error]:', err.message);
  }
};

const logSearchAction = async ({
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
        (user_id, name, user_type, action, description, has_file, file_path, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [user_id, name, user_type || 'user', action, description || null, has_file ? 1 : 0, file_path]
    );
  } catch (err) {
    console.error('[logSearchAction Error]:', err.message);
  }
};

const logUserAction = async ({
  user_id,
  action,
  metadata = null
}) => {
  try {
    await pool.query(
      'INSERT INTO user_logs (user_id, action, metadata, created_at) VALUES (?, ?, ?, NOW())',
      [user_id, action, typeof metadata === 'object' ? JSON.stringify(metadata) : metadata]
    );
  } catch (err) {
    console.error('[logUserAction Error]:', err.message);
  }
};

module.exports = {
  logActivity,
  updateActivityLog,
  logSearchAction,
  logUserAction
};
