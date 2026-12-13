import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Services
export const getServices = () => API.get('/services');
export const createService = (data) => API.post('/services', data);
export const checkService = (id) => API.post(`/services/${id}/check`);
export const toggleCrash = (id) => API.patch(`/services/${id}/simulate-crash`);
export const deleteService = (id) => API.delete(`/services/${id}`);

// Incidents (Full CRUD)
export const getIncidents = () => API.get('/incidents');
export const createIncident = (data) => API.post('/incidents', data);
export const updateIncident = (id, data) => API.put(`/incidents/${id}`, data);
export const deleteIncident = (id) => API.delete(`/incidents/${id}`);
