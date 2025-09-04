import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Schools API
export const schoolsAPI = {
  // Get all schools
  getAll: async () => {
    try {
      const response = await api.get('/schools');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch schools' };
    }
  },

  // Create new school
  create: async (schoolData) => {
    try {
      const formData = new FormData();
      
      // Append all form fields
      Object.keys(schoolData).forEach(key => {
        if (key === 'image' && schoolData[key]) {
          formData.append('image', schoolData[key]);
        } else if (key !== 'image') {
          formData.append(key, schoolData[key]);
        }
      });

      const response = await api.post('/schools', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to create school' };
    }
  },

  // Get single school
  getById: async (id) => {
    try {
      const response = await api.get(`/schools/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch school' };
    }
  },
};

export default api;