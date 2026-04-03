const { buildCompanyFilters } = require('./backend/utils/filterBuilder');

const query = {
  include_company_name: ['amazon', 'google'],
  include_industry: ['Financial Services', 'fine art'],
  operator: 'OR'
};

const result = buildCompanyFilters(query);
console.log(result.where, result.params);
