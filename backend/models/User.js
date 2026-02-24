const { hashPassword } = require('../utils/crypto');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING(150), allowNull: false },
      email: { type: DataTypes.STRING(150), allowNull: false, unique: true, validate: { isEmail: true } },
      password_hash: { type: DataTypes.STRING(255), allowNull: false },
      role: { type: DataTypes.ENUM('user', 'admin', 'superadmin'), defaultValue: 'user' },
      is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
      must_change_password: { type: DataTypes.BOOLEAN, defaultValue: false },
      two_factor_enabled: { type: DataTypes.BOOLEAN, defaultValue: false },
      two_factor_method: { type: DataTypes.ENUM('none', 'authenticator', 'email'), defaultValue: 'none' },
      two_factor_secret: { type: DataTypes.STRING(255), allowNull: true },
      two_factor_temp_secret: { type: DataTypes.STRING(255), allowNull: true },
      last_login_at: { type: DataTypes.DATE, allowNull: true },
    },
    {
      tableName: 'users',
      underscored: true,
      timestamps: true,
      indexes: [{ unique: true, fields: ['email'] }, { fields: ['role'] }],
      defaultScope: { attributes: { exclude: ['password_hash', 'two_factor_secret'] } },
      scopes: { withSecrets: { attributes: { include: ['password_hash', 'two_factor_secret'] } } },
    }
  );

  // 🔹 Auto-hash password before insert
  User.beforeCreate(async (user) => {
    if (user.password_hash && !user.password_hash.startsWith('$argon2')) {
      user.password_hash = await hashPassword(user.password_hash);
    }
  });

  // 🔹 Auto-hash password if updated
  User.beforeUpdate(async (user) => {
    if (user.changed('password_hash') && !user.password_hash.startsWith('$argon2')) {
      user.password_hash = await hashPassword(user.password_hash);
    }
  });

  // Safe JSON output
  User.prototype.toSafeJSON = function () {
    const values = { ...this.get() };
    delete values.password_hash;
    delete values.two_factor_secret;
    return values;
  };

  return User;
};
