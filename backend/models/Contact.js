// // models/Contact.js
// module.exports = (sequelize, DataTypes) => {
//   const Contact = sequelize.define("Contact", {
//     website: { type: DataTypes.STRING, allowNull: true },
//     email_address: { type: DataTypes.STRING, allowNull: true, unique: true },
//     domain: { type: DataTypes.STRING, allowNull: true },
//     email_status: { type: DataTypes.STRING, allowNull: true },
//     last_verified: { type: DataTypes.DATE, allowNull: true },
//     full_name: { type: DataTypes.STRING, allowNull: true },
//     first_name: { type: DataTypes.STRING, allowNull: true },
//     middle_name: { type: DataTypes.STRING, allowNull: true },
//     last_name: { type: DataTypes.STRING, allowNull: true },
//     job_title: { type: DataTypes.STRING, allowNull: true },
//     direct_dial: { type: DataTypes.STRING, allowNull: true },
//     linkedin_url: { type: DataTypes.STRING, allowNull: true },
//     city: { type: DataTypes.STRING, allowNull: true },
//     country: { type: DataTypes.STRING, allowNull: true },
//     state: { type: DataTypes.STRING, allowNull: true },
//     zip_code: { type: DataTypes.STRING, allowNull: true },
//     linkedin_connections: { type: DataTypes.INTEGER, allowNull: true },
//     gender: { type: DataTypes.STRING, allowNull: true },
//     experience: { type: DataTypes.INTEGER, allowNull: true },
//     updated_date: { type: DataTypes.DATE, allowNull: true },
//     years_in_current_role: { type: DataTypes.INTEGER, allowNull: true },

//     // Previous roles
//     previous_role_1: { type: DataTypes.STRING, allowNull: true },
//     previous_company_1: { type: DataTypes.STRING, allowNull: true },
//     previous_role_2: { type: DataTypes.STRING, allowNull: true },
//     previous_company_2: { type: DataTypes.STRING, allowNull: true },
//     previous_role_3: { type: DataTypes.STRING, allowNull: true },
//     previous_company_3: { type: DataTypes.STRING, allowNull: true },
//     previous_role_4: { type: DataTypes.STRING, allowNull: true },
//     previous_company_4: { type: DataTypes.STRING, allowNull: true },
//     previous_role_5: { type: DataTypes.STRING, allowNull: true },
//     previous_company_5: { type: DataTypes.STRING, allowNull: true },

//     // 🔑 Foreign key to Company
//     company_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       references: {
//         model: "companies",
//         key: "id"
//       }
//     }
//   }, {
//     tableName: "contacts",
//     timestamps: true,
//   });

//   Contact.associate = (models) => {
//     Contact.belongsTo(models.Company, {
//       foreignKey: "company_id",
//       as: "company"
//     });
//   };

//   return Contact;
// };


// models/Contact.js
const { indexContact, updateContactInES, deleteContactFromES } = require("../services/esSync");

module.exports = (sequelize, DataTypes) => {
  const Contact = sequelize.define("Contact", {
    company_website: { type: DataTypes.STRING, allowNull: true },
    email_address: { type: DataTypes.STRING, allowNull: true, unique: true },
    domain: { type: DataTypes.STRING, allowNull: true },
    email_status: { type: DataTypes.STRING, allowNull: true },
    last_verified: { type: DataTypes.DATE, allowNull: true },
    full_name: { type: DataTypes.STRING, allowNull: true },
    first_name: { type: DataTypes.STRING, allowNull: true },
    middle_name: { type: DataTypes.STRING, allowNull: true },
    last_name: { type: DataTypes.STRING, allowNull: true },
    job_title: { type: DataTypes.STRING, allowNull: true },
    direct_dial: { type: DataTypes.STRING, allowNull: true },
    linkedin_url: { type: DataTypes.STRING, allowNull: true },
    city: { type: DataTypes.STRING, allowNull: true },
    country: { type: DataTypes.STRING, allowNull: true },
    state: { type: DataTypes.STRING, allowNull: true },
    zip_code: { type: DataTypes.STRING, allowNull: true },
    linkedin_connections: { type: DataTypes.INTEGER, allowNull: true },
    gender: { type: DataTypes.STRING, allowNull: true },
    experience: { type: DataTypes.INTEGER, allowNull: true },
    updated_date: { type: DataTypes.DATE, allowNull: true },
    years_in_current_role: { type: DataTypes.INTEGER, allowNull: true },

    // Previous roles
    previous_role_1: { type: DataTypes.STRING, allowNull: true },
    previous_company_1: { type: DataTypes.STRING, allowNull: true },
    previous_role_2: { type: DataTypes.STRING, allowNull: true },
    previous_company_2: { type: DataTypes.STRING, allowNull: true },
    previous_role_3: { type: DataTypes.STRING, allowNull: true },
    previous_company_3: { type: DataTypes.STRING, allowNull: true },
    previous_role_4: { type: DataTypes.STRING, allowNull: true },
    previous_company_4: { type: DataTypes.STRING, allowNull: true },
    previous_role_5: { type: DataTypes.STRING, allowNull: true },
    previous_company_5: { type: DataTypes.STRING, allowNull: true },

    // 🔑 Foreign key to Company
    company_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "companies",
        key: "id"
      }
    }
  }, {
    tableName: "contacts",
    timestamps: true,
    indexes: [
      { unique: true, fields: ["email_address"] },
      { fields: ["domain"] },
      { fields: ["country"] },
      { fields: ["state"] },
      { fields: ["city"] },
      { fields: ["company_id"] },
      { fields: ["last_verified", "company_id"] },
      { type: "FULLTEXT", fields: ["job_title", "full_name"] }
    ]
  });

  Contact.associate = (models) => {
    Contact.belongsTo(models.Company, {
      foreignKey: "company_id",
      as: "company"
    });
  };

  // 🔄 Elasticsearch Sync Hooks
  Contact.afterCreate(async (contact) => indexContact(contact));
  Contact.afterUpdate(async (contact) => updateContactInES(contact));
  Contact.afterDestroy(async (contact) => deleteContactFromES(contact.id));

  return Contact;
};
