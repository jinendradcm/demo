import api, { fetchCsrfToken } from './api';

export const superAdminService = {
  // ---------------------- CREATE USER ---------------------- //
  createUser: async (userData) => {
    await fetchCsrfToken();
    const response = await api.post(
      '/superadmin/users/create',
      userData,
      { headers: { 'Content-Type': 'application/json' } }
    );
    return response.data;
  },

  // ---------------------- UPDATE USER ---------------------- //
  updateUser: async (userData) => {
    await fetchCsrfToken();
    const response = await api.put(
      '/superadmin/users/update',
      userData,
      { headers: { 'Content-Type': 'application/json' } }
    );
    return response.data;
  },

  // ---------------------- DELETE USER ---------------------- //
  deleteUser: async (userId) => {
    await fetchCsrfToken();
    const response = await api.delete('/superadmin/users/delete', {
      headers: { 'Content-Type': 'application/json' },
      data: { userId },
    });
    return response.data;
  },

  // ---------------------- RESET PASSWORD ---------------------- //
  resetPassword: async (passwordData) => {
    await fetchCsrfToken();
    const response = await api.post(
      '/superadmin/users/reset-password',
      passwordData,
      { headers: { 'Content-Type': 'application/json' } }
    );
    return response.data;
  },

  // ---------------------- LIST USERS ---------------------- //
  listUsers: async (page = 1, limit = 10) => {
    await fetchCsrfToken(); // ✅ Added CSRF for GET
    const response = await api.get('/superadmin/users/list', {
      params: { page, limit },
    });
    return response.data;
  },

  // ---------------------- FETCH USER LOGS ---------------------- //
  fetchUserLogs: async (userId) => {
    await fetchCsrfToken(); // ✅ Added CSRF for GET
    const response = await api.get('/superadmin/users/logs', {
      params: { userId },
    });
    return response.data;
  },

  // ---------------------- FETCH ALL SYSTEM LOGS ---------------------- //
   fetchAllLogs: async (page = 1) => {
    await fetchCsrfToken();
    const response = await api.get('/superadmin/systemlogs', {
      params: { page, limit:50 },
    });
    return response.data;
  },


  // ---------------------- DOWNLOAD FILE FROM LOG ---------------------- //
  downloadFileFromLog: async (logId) => {
    if (!logId) throw new Error('Log ID is required for file download');

    await fetchCsrfToken(); // ✅ Added CSRF for GET file download

    const response = await api.get(`/superadmin/systemlogs/download`, {
      params: { id: logId },
      responseType: 'blob', // crucial for file download
    });

    // Prepare browser download
    const blob = new Blob([response.data], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;

    // Infer filename if provided
    let fileName = `downloaded_file.csv`;
    const contentDisposition = response.headers['content-disposition'];
    if (contentDisposition) {
      const match = contentDisposition.match(/filename="?(.+)"?/);
      if (match && match[1]) {
        fileName = match[1].endsWith('.csv') ? match[1] : `${match[1]}.csv`;
      }
    }

    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },

// ---------------------- EXPORT LOGS (CSV DOWNLOAD) ---------------------- //
exportLogs: async ({ file_name, types, from, to, activityType = "all" }) => {
  if (!from || !to) throw new Error("Date range (from and to) is required");

  await fetchCsrfToken();

  const response = await api.post(
    "/superadmin/systemlogs/exportlogs",
    { file_name, types, from, to, activityType }, // ✅ added activityType here
    { responseType: "blob" }
  );

  // ✅ Proper MIME + BOM for CSV
  const blob = new Blob(["\ufeff", response.data], {
    type: "text/csv;charset=utf-8;",
  });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;

  // ✅ Extract filename from headers or fallback
  const contentDisposition = response.headers["content-disposition"];
  let exportFileName = file_name || "logs_export.csv";
  if (contentDisposition) {
    const match = contentDisposition.match(/filename="?(.+)"?/);
    if (match && match[1]) exportFileName = match[1];
  }

  link.setAttribute("download", exportFileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
},

// ---------------------- AUTOMATION JOBS ---------------------- //
getAutomationJob: async () => {
  await fetchCsrfToken();
  const response = await api.get('/superadmin/automation/job');
  return response.data;
},

startAutomationJob: async () => {
  await fetchCsrfToken();
  const response = await api.post('/superadmin/automation/job/start');
  return response.data;
},

stopAutomationJob: async () => {
  await fetchCsrfToken();
  const response = await api.post('/superadmin/automation/job/stop');
  return response.data;
},

pauseAutomationJob: async () => {
  await fetchCsrfToken();
  const response = await api.post('/superadmin/automation/job/pause');
  return response.data;
},

getAutomationLogs: async () => {
  await fetchCsrfToken();
  const response = await api.get('/superadmin/automation/job/logs');
  return response.data;
},

updateConcurrency: async (concurrency) => {
  await fetchCsrfToken();
  const response = await api.patch('/superadmin/automation/job/concurrency', { concurrency });
  return response.data;
},

getResourceUsage: async () => {
  await fetchCsrfToken();
  const response = await api.get('/superadmin/automation/resources');
  return response.data;
},
};



// import api, { fetchCsrfToken } from './api';

// export const superAdminService = {
//   // CREATE USER
//   createUser: async (userData) => {
//     // Ensure CSRF token is fetched before sending request
//     await fetchCsrfToken();
//     const response = await api.post('/superadmin/users/create', userData);
//     return response.data;
//   },

//   // UPDATE USER
//   updateUser: async (userData) => {
//     await fetchCsrfToken();
//     const response = await api.put('/superadmin/users/update', userData);
//     return response.data;
//   },

//   // DELETE USER
//   deleteUser: async (userId) => {
//     await fetchCsrfToken();
//     const response = await api.delete('/superadmin/users/delete', {
//       data: { userId },
//     });
//     return response.data;
//   },

//   // RESET PASSWORD
//   resetPassword: async (passwordData) => {
//     await fetchCsrfToken();
//     const response = await api.post('/superadmin/users/reset-password', passwordData);
//     return response.data;
//   },

//   // LIST USERS (GET request, CSRF not required but included by interceptor)
//   listUsers: async (page = 1, limit = 10) => {
//     const response = await api.get('/superadmin/users/list', {
//       params: { page, limit },
//     });
//     return response.data;
//   },

//   // FETCH USER LOGS (GET request)
//   fetchUserLogs: async (userId) => {
//     const response = await api.get('/superadmin/users/logs', {
//       params: { userId },
//     });
//     return response.data;
//   },
// };
