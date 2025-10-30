import api, { fetchCsrfToken } from './api';

class SearchService {
  // -------------------- SEARCH: PEOPLE -------------------- //
  async searchPeople(filters = {}) {
    try {
      await fetchCsrfToken(); // CSRF for GET
      const params = this.buildSearchParams(filters);
      const response = await api.get('/user/people', { params });
      return response.data;
    } catch (error) {
      console.error('❌ Error searching people:', error);
      throw error;
    }
  }

  // -------------------- SEARCH: COMPANIES -------------------- //
  async searchCompanies(filters = {}) {
    try {
      await fetchCsrfToken(); // CSRF for GET
      const params = this.buildSearchParams(filters);
      const response = await api.get('/user/companies', { params });
      return response.data;
    } catch (error) {
      console.error('❌ Error searching companies:', error);
      throw error;
    }
  }

  // -------------------- EXPAND COLUMNS -------------------- //
  async expandColumns(type, ids, columns) {
    try {
      if (!type || !ids || !columns) {
        throw new Error('Missing required parameters for expandColumns');
      }

      await fetchCsrfToken(); // CSRF for GET
      const params = {
        type,
        ids: Array.isArray(ids) ? ids.join(',') : ids,
        columns: Array.isArray(columns) ? columns.join(',') : columns,
      };

      const response = await api.get('/user/expand', { params });
      return response.data;
    } catch (error) {
      console.error('❌ Error expanding columns:', error);
      throw error;
    }
  }

  // -------------------- BUILD SEARCH PARAMS -------------------- //
  buildSearchParams(filters) {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(key, v));
        } else {
          params.append(key, value);
        }
      }
    });

    return params;
  }

  // -------------------- PAGINATION HELPERS -------------------- //
  async searchPeopleWithPagination(filters = {}, page = 1, limit = 25) {
    return this.searchPeople({ ...filters, page, limit });
  }

  async searchPeopleWithCursor(filters = {}, cursor = null, limit = 25) {
    return this.searchPeople({ ...filters, cursor, limit });
  }

  async searchCompaniesWithPagination(filters = {}, page = 1, limit = 25) {
    return this.searchCompanies({ ...filters, page, limit });
  }

  async searchCompaniesWithCursor(filters = {}, cursor = null, limit = 25) {
    return this.searchCompanies({ ...filters, cursor, limit });
  }

  // -------------------- FILTER OPTIONS -------------------- //
  async getFilterOptions(type) {
    await fetchCsrfToken(); // Ensure CSRF even for filter fetches

    const peopleFilters = {
      job_title: [],
      country: [],
      industry: [],
      years_in_current_role_min: 0,
      years_in_current_role_max: 50,
      linkedin_connections_min: 0,
      linkedin_connections_max: 50000,
    };

    const companyFilters = {
      industry: [],
      sub_industry: [],
      employee_size_min: 0,
      employee_size_max: 100000,
      founded_year_min: 1900,
      founded_year_max: new Date().getFullYear(),
      ownership_type: [],
    };

    return type === 'people' ? peopleFilters : companyFilters;
  }

  // -------------------- EXPORT SEARCH RESULTS -------------------- //
  async exportSearchResults(tableName, filters = {}, exportName = null) {
    try {
      await fetchCsrfToken(); // CSRF before search/export

      const searchResult =
        tableName === 'contacts'
          ? await this.searchPeople({ ...filters, limit: 25000 })
          : await this.searchCompanies({ ...filters, limit: 25000 });

      const selectedIds = (searchResult?.data || []).map((item) => item.id);

      if (!selectedIds.length) {
        throw new Error('No results found to export.');
      }

      const ExportService = (await import('./exportService')).default;

      await fetchCsrfToken(); // CSRF again before export
      return ExportService.createExport({
        tableName,
        selectedIds,
        exportName: exportName || `${tableName}_search_export_${Date.now()}`,
      });
    } catch (error) {
      console.error('❌ Error exporting search results:', error);
      throw error;
    }
  }
    // -------------------- PEOPLE SUGGESTIONS -------------------- //
  async getPeopleSearchSuggestions(query = "") {
    try {
      await fetchCsrfToken(); // CSRF for GET
      const params = { q: query };
      const response = await api.get('/user/people/suggestions', { params });
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching people suggestions:', error);
      throw error;
    }
  }

  // -------------------- COMPANY SUGGESTIONS -------------------- //
  async getCompanySuggestions(query = "") {
    try {
      await fetchCsrfToken(); // CSRF for GET
      const params = { q: query };
      const response = await api.get('/user/company/suggestions', { params });
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching company suggestions:', error);
      throw error;
    }
  }
   async uploadSearch(file, type = 'companies', options = {}) {
    const { page = 1, perPage = 25, expand = [], expandType = null } = options;

    if (!file) throw new Error('File is required for uploadSearch');

    try {
      // fetch CSRF token (keeps your current flow)
      await fetchCsrfToken();

      // build form data
      const formData = new FormData();
      formData.append('file', file);

      // axios POST with query params for type/page
      // Note: do NOT set Content-Type; axios will set multipart boundary
      const response = await api.post('/user/upload', formData, {
        params: { type, page, limit: perPage },
      });

      const payload = response.data;

      // If the backend already returns expanded columns you may not need this.
      // If the caller requested additional expand columns, fetch them and merge.
      if (Array.isArray(expand) && expand.length && payload?.data?.length) {
        // decide expand endpoint type
        const expType = expandType || (type === 'companies' ? 'companies' : 'people');

        // collect ids from payload (contacts use contact_id; companies use id)
        const ids = payload.data.map(item => {
          // prefer contact_id for contact rows that came as join; fallback to id
          return item.id ?? item.contact_id;
        }).filter(Boolean);

        if (ids.length) {
          // fetch expanded columns
          const expandRes = await this.expandColumns(expType, ids, expand);
          // expandRes.data is map id => expanded fields (per your backend)
          const expandedMap = expandRes?.data || {};

          // merge expanded fields back into each row by id
          const mergedData = payload.data.map(row => {
            const rowId = row.id ?? row.contact_id;
            const extra = expandedMap[rowId] || {};
            return { ...row, ...extra };
          });

          payload.data = mergedData;
        }
      }

      return payload;
    } catch (error) {
      console.error('❌ Error uploadSearch:', error);
      throw error;
    }
  }
}



export default new SearchService();
