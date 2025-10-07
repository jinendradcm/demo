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
    const response = await api.get(`/admin/progress/${table}`);
    return response.data;
  },

  // ---------------------- Dashboard Stats ---------------------- //
  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  getIndustryDistribution: async () => {
    const response = await api.get('/admin/stats/industry-distribution');
    return response.data;
  },

  getGrowthPerformance: async (interval = 'monthly') => {
    const response = await api.get('/admin/stats/growth-performance', {
      params: { interval },
    });
    return response.data;
  },

  // ---------------------- Upload Logs ---------------------- //
  listUploads: async (page = 1, limit = 50) => {
    const response = await api.get('/admin/uploads', {
      params: { page, limit },
    });
    return response.data;
  },

  downloadUpload: async (logId) => {
    const response = await api.get(`/admin/uploads/download/${logId}`, {
      responseType: 'blob', // important for downloading files
    });
    return response.data;
  },

  // ---------------------- User Upload Summary ---------------------- //
  getUserUploadSummary: async () => {
    const response = await api.get('/admin/upload-summary');
    return response.data;
  },

  //update the data
   // ---------------------- CSV Update ---------------------- //
  updateContacts: async (file) => {
    await fetchCsrfToken();
    const formData = new FormData();
    formData.append("file", file);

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

