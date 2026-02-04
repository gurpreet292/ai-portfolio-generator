/**
 * Portfolio Context
 * Manages portfolio data globally
 */

import React, { createContext, useState, useEffect, useContext } from 'react';
import { toast } from 'react-toastify';
import portfolioService from '../services/portfolioService';
import { useAuth } from './AuthContext';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchPortfolio();
    }
  }, [isAuthenticated]);

  const fetchPortfolio = async () => {
    try {
      setLoading(true);
      console.log('PortfolioContext: Fetching portfolio...');
      console.log('PortfolioContext: Auth token:', localStorage.getItem('token') ? 'exists' : 'missing');
      const response = await portfolioService.getPortfolio();
      console.log('PortfolioContext: Full response:', response);
      console.log('PortfolioContext: response.data:', response.data);
      console.log('PortfolioContext: response.data.data:', response.data.data);
      
      // The backend returns {success: true, data: {portfolio: {...}}}
      // Axios gives us response.data, so portfolio is at response.data.data.portfolio
      const portfolioData = response.data?.data?.portfolio || response.data?.portfolio;
      
      console.log('PortfolioContext: Portfolio object:', portfolioData);
      console.log('PortfolioContext: Portfolio skills:', portfolioData?.skills?.length);
      console.log('PortfolioContext: Portfolio projects:', portfolioData?.projects?.length);
      
      if (portfolioData) {
        setPortfolio(portfolioData);
        console.log('PortfolioContext: Portfolio state updated successfully');
      } else {
        console.error('PortfolioContext: No portfolio in response');
        setPortfolio(null);
      }
    } catch (error) {
      console.error('PortfolioContext: Failed to fetch portfolio:', error);
      console.error('PortfolioContext: Error response:', error.response);
      console.error('PortfolioContext: Error message:', error.message);
      setPortfolio(null);
      if (error.response?.status !== 404) {
        toast.error(error.response?.data?.message || 'Failed to load portfolio');
      }
    } finally {
      setLoading(false);
    }
  };

  const updatePortfolio = async (data) => {
    try {
      setLoading(true);
      const response = await portfolioService.updatePortfolio(data);
      const portfolioData = response.data?.data?.portfolio || response.data?.portfolio;
      setPortfolio(portfolioData);
      toast.success('Portfolio updated successfully!');
      return response;
    } catch (error) {
      console.error('Update error:', error);
      toast.error(error.response?.data?.message || 'Failed to update portfolio');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const addProject = async (projectData) => {
    try {
      const response = await portfolioService.addProject(projectData);
      const portfolioData = response.data?.data?.portfolio || response.data?.portfolio;
      setPortfolio(portfolioData);
      toast.success('Project added successfully!');
      return response;
    } catch (error) {
      toast.error('Failed to add project');
      throw error;
    }
  };

  const updateProject = async (projectId, projectData) => {
    try {
      const response = await portfolioService.updateProject(projectId, projectData);
      const portfolioData = response.data?.data?.portfolio || response.data?.portfolio;
      setPortfolio(portfolioData);
      toast.success('Project updated successfully!');
      return response;
    } catch (error) {
      toast.error('Failed to update project');
      throw error;
    }
  };

  const deleteProject = async (projectId) => {
    try {
      const response = await portfolioService.deleteProject(projectId);
      const portfolioData = response.data?.data?.portfolio || response.data?.portfolio;
      setPortfolio(portfolioData);
      toast.success('Project deleted successfully!');
      return response;
    } catch (error) {
      toast.error('Failed to delete project');
      throw error;
    }
  };

  const value = {
    portfolio,
    loading,
    fetchPortfolio,
    updatePortfolio,
    addProject,
    updateProject,
    deleteProject,
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};
