// utils/normalizeHeaders.js
function normalizeHeaders(row) {
  const normalized = {};
  for (let key in row) {
    if (!key) continue;
    const clean = key.toLowerCase().trim().replace(/[\s_]+/g, "");
    normalized[clean] = row[key];
  }
  return normalized;
}

module.exports = normalizeHeaders;
