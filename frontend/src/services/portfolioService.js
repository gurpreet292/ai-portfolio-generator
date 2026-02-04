/**
 * Portfolio Service
 * Handles all portfolio-related API calls
 */

import api from './api';

const portfolioService = {
  getPortfolio: async () => {
    const response = await api.get('/portfolio');
    return response;
  },

  getPortfolioBySlug: async (slug) => {
    const response = await api.get(`/portfolio/public/${slug}`);
    return response;
  },

  updatePortfolio: async (data) => {
    const response = await api.put('/portfolio', data);
    return response;
  },

  addProject: async (data) => {
    const response = await api.post('/portfolio/project', data);
    return response;
  },

  updateProject: async (projectId, data) => {
    const response = await api.put(`/portfolio/project/${projectId}`, data);
    return response;
  },

  deleteProject: async (projectId) => {
    const response = await api.delete(`/portfolio/project/${projectId}`);
    return response;
  },

  addExperience: async (data) => {
    const response = await api.post('/portfolio/experience', data);
    return response;
  },

  addEducation: async (data) => {
    const response = await api.post('/portfolio/education', data);
    return response;
  },

  loadSampleData: async () => {
    const response = await api.post('/portfolio/load-sample');
    return response;
  },

  exportHTML: async () => {
    const response = await api.get('/portfolio/export/html');
    return response;
  },

  exportPDF: async () => {
    const response = await api.get('/portfolio/export/pdf', {
      responseType: 'blob',
    });
    return response;
  },

  exportReact: async () => {
    const response = await api.get('/portfolio/export/react');
    return response;
  },
};

export default portfolioService;
