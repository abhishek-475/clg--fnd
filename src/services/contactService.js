import API from './api';

export const contactService = {
  sendMessage: async (messageData) => {
    const response = await API.post('/contact', messageData);
    return response.data;
  },

  getMessages: async (params = {}) => {
    const response = await API.get('/contact', { params });
    return response.data;
  },

  updateMessageStatus: async (id, statusData) => {
    const response = await API.put(`/contact/${id}/status`, statusData);
    return response.data;
  },

  addResponse: async (id, responseData) => {
    const response = await API.post(`/contact/${id}/response`, responseData);
    return response.data;
  }
};