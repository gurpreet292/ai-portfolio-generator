/**
 * Portfolio Routes
 */

const express = require('express');
const router = express.Router();
const {
  getPortfolio,
  getPortfolioBySlug,
  updatePortfolio,
  addProject,
  updateProject,
  deleteProject,
  addExperience,
  addEducation,
  loadSampleData,
} = require('../controllers/portfolioController');
const {
  exportHTML,
  exportPDF,
  exportReact,
} = require('../controllers/exportController');
const { protect } = require('../middleware/auth');
const { portfolioValidation, validate } = require('../middleware/validation');

// Public routes
router.get('/public/:slug', getPortfolioBySlug);

// Protected routes
router.get('/', protect, getPortfolio);
router.put('/', protect, portfolioValidation, validate, updatePortfolio);
router.post('/load-sample', protect, loadSampleData);

// Project routes
router.post('/project', protect, addProject);
router.put('/project/:projectId', protect, updateProject);
router.delete('/project/:projectId', protect, deleteProject);

// Experience routes
router.post('/experience', protect, addExperience);

// Education routes
router.post('/education', protect, addEducation);

// Export routes
router.get('/export/html', protect, exportHTML);
router.get('/export/pdf', protect, exportPDF);
router.get('/export/react', protect, exportReact);

module.exports = router;
