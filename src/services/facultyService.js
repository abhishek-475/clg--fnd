import API from './api';

export const facultyService = {
  getFaculty: async () => {
    const response = await API.get('/faculty');
    return response.data;
  },

  getFacultyById: async (id) => {
    const response = await API.get(`/faculty/${id}`);
    return response.data;
  },

  getFacultyByDepartment: async (department) => {
    const response = await API.get(`/faculty/department/${department}`);
    return response.data;
  },

  updateFaculty: async (id, facultyData) => {
    const response = await API.put(`/faculty/${id}`, facultyData);
    return response.data;
  },

  getFacultyCourses: async (facultyId) => {
    const response = await API.get(`/courses/faculty/${facultyId}`);
    return response.data;
  }
};