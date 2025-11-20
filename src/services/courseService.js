import API from './api';

// Retry configuration
const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const fetchWithRetry = async (apiCall, retries = MAX_RETRIES) => {
  try {
    return await apiCall();
  } catch (error) {
    if (retries > 0 && (error.code === 'ERR_NETWORK' || error.response?.status >= 500)) {
      console.log(`Retrying request... ${retries} attempts left`);
      await delay(RETRY_DELAY);
      return fetchWithRetry(apiCall, retries - 1);
    }
    throw error;
  }
};

export const courseService = {
  getCourses: async (params = {}) => {
    return fetchWithRetry(async () => {
      const response = await API.get('/courses', { params });
      return response.data;
    });
  },

  getCourse: async (id) => {
    return fetchWithRetry(async () => {
      const response = await API.get(`/courses/${id}`);
      return response.data;
    });
  },

  createCourse: async (courseData) => {
    const response = await API.post('/courses', courseData);
    return response.data;
  },

  updateCourse: async (id, courseData) => {
    const response = await API.put(`/courses/${id}`, courseData);
    return response.data;
  },

  deleteCourse: async (id) => {
    const response = await API.delete(`/courses/${id}`);
    return response.data;
  },

  enrollInCourse: async (id) => {
    const response = await API.post(`/courses/${id}/enroll`);
    return response.data;
  },

  unenrollFromCourse: async (id) => {
    const response = await API.post(`/courses/${id}/unenroll`);
    return response.data;
  },

  addResource: async (id, resourceData) => {
    const response = await API.post(`/courses/${id}/resources`, resourceData);
    return response.data;
  },

  getStudentCourses: async () => {
    const response = await API.get('/courses/student/enrolled');
    return response.data;
  },

  getFacultyCourses: async (facultyId) => {
    const response = await API.get(`/courses/faculty/${facultyId}`);
    return response.data;
  },

  // Health check to verify server status
  healthCheck: async () => {
    try {
      const response = await API.get('/health', { timeout: 5000 });
      return { healthy: true, data: response.data };
    } catch (error) {
      return { healthy: false, error: error.message };
    }
  }
};