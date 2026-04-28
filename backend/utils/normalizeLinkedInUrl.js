/**
 * Normalizes a LinkedIn URL to a standard format: https://www.linkedin.com/in/{profileId}
 * @param {string} url 
 * @returns {string|null}
 */
function normalizeLinkedInUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());

    // Ensure it's LinkedIn
    if (!parsed.hostname.includes("linkedin.com")) return null;

    // Extract pathname
    let path = parsed.pathname;

    // Match /in/{profile}
    const match = path.match(/^\/in\/([^\/?#]+)/i);
    if (!match) return null;

    const profileId = match[1]; // keep encoded form as-is

    return `https://www.linkedin.com/in/${profileId}`;
  } catch (err) {
    return null;
  }
}

module.exports = normalizeLinkedInUrl;
