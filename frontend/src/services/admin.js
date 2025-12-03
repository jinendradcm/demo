// import api, { fetchCsrfToken } from './api';

// export const adminServices = {
//   uploadContacts: async (file) => {
//     await fetchCsrfToken();
//     const formData = new FormData();
//     formData.append("file", file); // must match multer.single("file")

//     const response = await api.post('/admin/contacts', formData);
//     return response.data;
//   },

//   uploadCompanies: async (file) => {
//     await fetchCsrfToken();
//     const formData = new FormData();
//     formData.append("file", file); // must match multer.single("file")

//     const response = await api.post('/admin/companies', formData);
//     return response.data;
//   },
  
// };

import api, { fetchCsrfToken } from './api';

export const adminServices = {
  // ---------------------- CSV Upload ---------------------- //
  uploadContacts: async (file, actionType = 'insert') => {
    await fetchCsrfToken();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("action_type", actionType);

    const response = await api.post('/admin/contacts', formData);
    return response.data;
  },

  uploadCompanies: async (file, actionType = 'insert') => {
    await fetchCsrfToken();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("action_type", actionType);

    const response = await api.post('/admin/companies', formData);
    return response.data;
  },

  // ---------------------- Upload Progress ---------------------- //
  getUploadProgress: async (table) => {
    await fetchCsrfToken();
    const response = await api.get(`/admin/progress/${table}`);
    return response.data;
  },

  // ---------------------- Dashboard Stats ---------------------- //
  getStats: async () => {
    await fetchCsrfToken();
    const response = await api.get('/admin/stats');
    return response.data;
  },

  getIndustryDistribution: async () => {
    await fetchCsrfToken();
    const response = await api.get('/admin/stats/industry-distribution');
    return response.data;
  },

  getGrowthPerformance: async (interval = 'monthly') => {
    await fetchCsrfToken();
    const response = await api.get('/admin/stats/growth-performance', {
      params: { interval },
    });
    return response.data;
  },

  // ---------------------- Upload Logs ---------------------- //
  listUploads: async (page = 1, limit = 50) => {
    await fetchCsrfToken();
    const response = await api.get('/admin/uploads', {
      params: { page, limit },
    });
    return response.data;
  },

  downloadUpload: async (logId) => {
    await fetchCsrfToken();
    const response = await api.get(`/admin/uploads/download/${logId}`, {
      responseType: 'blob', // important for file downloads
    });
    return response.data;
  },

  // ---------------------- User Upload Summary ---------------------- //
  getUserUploadSummary: async () => {
    await fetchCsrfToken();
    const response = await api.get('/admin/upload-summary');
    return response.data;
  },

  // ---------------------- CSV Update ---------------------- //
  updateContacts: async (file,matchColumns) => {
    await fetchCsrfToken();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("match_columns",JSON.stringify(matchColumns));
    const response = await api.post('/admin/updatecontacts', formData);
    return response.data;
  },

  updateCompanies: async (file) => {
    await fetchCsrfToken();
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post('/admin/updatecompanies', formData);
    return response.data;
  },
};
