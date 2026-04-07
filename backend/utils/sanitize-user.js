function sanitizeUser(user) {
  if (!user) return user;

  // 🔹 Explicitly only return non-sensitive fields
  const safeUser = {
    id: user.id || user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    is_active: !!user.is_active,
    must_change_password: !!user.must_change_password,
    two_factor_enabled: !!user.two_factor_enabled,
    two_factor_method: user.two_factor_method || "none",
    last_login_at: user.last_login_at || null,
    created_at: user.created_at || null,
    updated_at: user.updated_at || null,
  };

  return safeUser;
}

module.exports = sanitizeUser;
