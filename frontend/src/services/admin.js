import api, { fetchCsrfToken } from './api';

export const adminServices = {
  uploadContacts: async (file) => {
    await fetchCsrfToken();
    const formData = new FormData();
    formData.append("file", file); // must match multer.single("file")

    const response = await api.post('/admin/contacts', formData);
    return response.data;
  },

  uploadCompanies: async (file) => {
    await fetchCsrfToken();
    const formData = new FormData();
    formData.append("file", file); // must match multer.single("file")

    const response = await api.post('/admin/companies', formData);
    return response.data;
  },
};
