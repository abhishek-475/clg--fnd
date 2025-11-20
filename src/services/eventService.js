import API from './api';

export const eventService = {
  getEvents: async (params = {}) => {
    const response = await API.get('/events', { params });
    return response.data;
  },

  getEvent: async (id) => {
    const response = await API.get(`/events/${id}`);
    return response.data;
  },

  createEvent: async (eventData) => {
    const response = await API.post('/events', eventData);
    return response.data;
  },

  updateEvent: async (id, eventData) => {
    const response = await API.put(`/events/${id}`, eventData);
    return response.data;
  },

  registerForEvent: async (id) => {
    const response = await API.post(`/events/${id}/register`);
    return response.data;
  },

  getRegisteredEvents: async () => {
    const response = await API.get('/events/user/registered');
    return response.data;
  }
};