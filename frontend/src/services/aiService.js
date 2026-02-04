/**
 * AI Service
 * Handles all AI-related API calls
 */

import api from './api';

const aiService = {
  enhanceBio: async (bio) => {
    const response = await api.post('/ai/enhance-bio', { bio });
    return response.data;
  },

  enhanceProjectDescription: async (description, technologies) => {
    const response = await api.post('/ai/enhance-project', {
      description,
      technologies,
    });
    return response.data;
  },

  enhanceExperienceDescription: async (description, position, company) => {
    const response = await api.post('/ai/enhance-experience', {
      description,
      position,
      company,
    });
    return response.data;
  },

  generateSummary: async () => {
    const response = await api.post('/ai/generate-summary');
    return response.data;
  },

  enhancePortfolio: async () => {
    const response = await api.post('/ai/enhance-portfolio');
    return response.data;
  },
};

export default aiService;
