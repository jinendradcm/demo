import api, { fetchCsrfToken } from './api';

class ExportService {
  // ---------- CREATE EXPORT JOB ----------
  async createExport(exportData) {
    try {
      await fetchCsrfToken(); // Required for CSRF-protected POST
      const response = await api.post('/exports/create', exportData);
      return response.data;
    } catch (error) {
      console.error('❌ Error creating export:', error);
      throw error;
    }
  }

  // ---------- LIST ALL EXPORTS ----------
  async listExports(page=1,limit=25) {
    try {
      const response = await api.get('/exports/list');
      return response.data;
    } catch (error) {
      console.error('❌ Error listing exports:', error);
      throw error;
    }
  }

  // ---------- GET EXPORT PROGRESS ----------
  async getExportProgress(exportId) {
    try {
      const response = await api.get(`/exports/progress/${exportId}`);
      return response.data;
    } catch (error) {
      console.error('❌ Error getting export progress:', error);
      throw error;
    }
  }

  // ---------- DOWNLOAD COMPLETED EXPORT ----------
async downloadExport(exportId) {
  try {
    const response = await api.get(`/exports/download/${exportId}`, {
      responseType: 'blob', // <-- crucial for file
      headers: {
        'Cache-Control': 'no-cache', // prevent 304
      },
    });
    return response; // keep full response to read headers
  } catch (error) {
    console.error('❌ Error downloading export:', error);
    throw error;
  }
}


  // ---------- HANDLE FILE DOWNLOAD ----------
  handleFileDownload(blobResponse, filename = null) {
  if (!blobResponse || !blobResponse.data) {
    console.error('⚠️ Invalid blob response');
    return;
  }

  // Try to get filename from Content-Disposition header
  const contentDisposition = blobResponse.headers['content-disposition'];
  if (!filename && contentDisposition) {
    const match = contentDisposition.match(/filename="?(.+)"?/);
    if (match && match[1]) filename = match[1];
  }

  // Fallback filename
  filename = filename || `export_${Date.now()}.csv`;

  // Create download
  const url = window.URL.createObjectURL(blobResponse.data instanceof Blob ? blobResponse.data : new Blob([blobResponse.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

  // ---------- POLL EXPORT PROGRESS ----------
  async pollExportProgress(exportId, interval = 3000, timeout = 300000) {
    return new Promise((resolve, reject) => {
      const startTime = Date.now();

      const poll = async () => {
        try {
          const progressResponse = await this.getExportProgress(exportId);
          const { success, data } = progressResponse;

          if (!success) {
            return reject(new Error('Failed to fetch export progress'));
          }

          if (data.status === 'completed' || data.progress >= 100) {
            resolve(data);
          } else if (data.status === 'failed') {
            reject(new Error('Export failed'));
          } else if (Date.now() - startTime > timeout) {
            reject(new Error('Export timeout'));
          } else {
            setTimeout(poll, interval);
          }
        } catch (error) {
          reject(error);
        }
      };

      poll();
    });
  }
}

export default new ExportService();
