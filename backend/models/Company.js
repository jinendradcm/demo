// // models/Company.js
// module.exports = (sequelize, DataTypes) => {
//   const Company = sequelize.define("Company", {
//     website: { type: DataTypes.STRING, allowNull: false },
//     company_name: { type: DataTypes.STRING, allowNull: false },
//     sub_industry: { type: DataTypes.STRING, allowNull: true },
//     industry: { type: DataTypes.STRING, allowNull: true },
//     founded_year: { type: DataTypes.INTEGER, allowNull: true },
//     company_city: { type: DataTypes.STRING, allowNull: true },
//     company_state: { type: DataTypes.STRING, allowNull: true },
//     company_postal_code: { type: DataTypes.STRING, allowNull: true },
//     company_country: { type: DataTypes.STRING, allowNull: true },
//     company_linkedin_url: { type: DataTypes.STRING, allowNull: true },
//     twitter_url: { type: DataTypes.STRING, allowNull: true },
//     facebook_url: { type: DataTypes.STRING, allowNull: true },
//     locations_details: { type: DataTypes.TEXT, allowNull: true },
//     sic_codes: { type: DataTypes.STRING, allowNull: true },
//     naics: { type: DataTypes.STRING, allowNull: true },
//     hq: { type: DataTypes.STRING, allowNull: true },
//     associated_websites: { type: DataTypes.TEXT, allowNull: true },
//     associated_names: { type: DataTypes.TEXT, allowNull: true },
//     technology_spent: { type: DataTypes.STRING, allowNull: true },
//     web_technology_spent: { type: DataTypes.STRING, allowNull: true },
//     tech_stack: { type: DataTypes.TEXT, allowNull: true },
//     ownership_type: { type: DataTypes.ENUM("public", "private", "gov"), allowNull: true },
//     last_updated: { type: DataTypes.DATE, allowNull: true },
//     product_based: { type: DataTypes.STRING, allowNull: true },
//     industry_served: { type: DataTypes.STRING, allowNull: true },
//     specialization: { type: DataTypes.STRING, allowNull: true },
//     linkedin_employees: { type: DataTypes.INTEGER, allowNull: true },
//     actual_employee_size: { type: DataTypes.INTEGER, allowNull: true },
//   }, {
//     tableName: "companies",
//     timestamps: true,
//   });

//   Company.associate = (models) => {
//     Company.hasMany(models.Contact, {
//       foreignKey: "company_id",
//       as: "contacts",
//       onDelete: "CASCADE", // if company is deleted, delete contacts
//       onUpdate: "CASCADE"
//     });
//   };

//   return Company;
// };

  // models/Company.js
  const { indexCompany, updateCompanyInES, deleteCompanyFromES } = require("../services/esSync");

  module.exports = (sequelize, DataTypes) => {
    const Company = sequelize.define("Company", {
      website: { type: DataTypes.STRING, allowNull: false },
      company_name: { type: DataTypes.STRING, allowNull: false },
      sub_industry: { type: DataTypes.STRING, allowNull: true },
      industry: { type: DataTypes.STRING, allowNull: true },
      founded_year: { type: DataTypes.INTEGER, allowNull: true },
      company_city: { type: DataTypes.STRING, allowNull: true },
      company_state: { type: DataTypes.STRING, allowNull: true },
      company_postal_code: { type: DataTypes.STRING, allowNull: true },
      company_country: { type: DataTypes.STRING, allowNull: true },
      company_linkedin_url: { type: DataTypes.STRING, allowNull: true },
      twitter_url: { type: DataTypes.STRING, allowNull: true },
      facebook_url: { type: DataTypes.STRING, allowNull: true },
      locations_details: { type: DataTypes.TEXT, allowNull: true },
      sic_codes: { type: DataTypes.STRING, allowNull: true },
      naics: { type: DataTypes.STRING, allowNull: true },
      hq: { type: DataTypes.STRING, allowNull: true },
      associated_websites: { type: DataTypes.TEXT, allowNull: true },
      associated_names: { type: DataTypes.TEXT, allowNull: true },
      technology_spent: { type: DataTypes.STRING, allowNull: true },
      web_technology_spent: { type: DataTypes.STRING, allowNull: true },
      tech_stack: { type: DataTypes.TEXT, allowNull: true },
      ownership_type: { type: DataTypes.ENUM("public", "private", "gov"), allowNull: true },
      last_updated: { type: DataTypes.DATE, allowNull: true },
      product_based: { type: DataTypes.STRING, allowNull: true },
      industry_served: { type: DataTypes.STRING, allowNull: true },
      specialization: { type: DataTypes.STRING, allowNull: true },
      linkedin_employees: { type: DataTypes.INTEGER, allowNull: true },
      actual_employee_size: { type: DataTypes.INTEGER, allowNull: true },
    }, {
      tableName: "companies",
      timestamps: true,
      indexes: [
        { type: "FULLTEXT", fields: ["company_name"] },
        { fields: ["industry"] },
        { fields: ["sub_industry"] },
        { fields: ["company_country"] },
        { fields: ["company_state"] },
        { fields: ["company_city"] },
        { fields: ["founded_year"] },
        { fields: ["sic_codes"] },
        { fields: ["naics"] },
        { fields: ["last_updated"] }
      ]
    });

    Company.associate = (models) => {
      Company.hasMany(models.Contact, {
        foreignKey: "company_id",
        as: "contacts",
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
      });
    };

    // 🔄 Elasticsearch Sync Hooks
    Company.afterCreate(async (company) => indexCompany(company));
    Company.afterUpdate(async (company) => updateCompanyInES(company));
    Company.afterDestroy(async (company) => deleteCompanyFromES(company.id));

    return Company;
  };
