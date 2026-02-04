/**
 * AI Routes
 */

const express = require('express');
const router = express.Router();
const {
  enhanceBio,
  enhanceProjectDescription,
  enhanceExperienceDescription,
  generateSummary,
  enhancePortfolio,
} = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

// All AI routes are protected
router.post('/enhance-bio', protect, enhanceBio);
router.post('/enhance-project', protect, enhanceProjectDescription);
router.post('/enhance-experience', protect, enhanceExperienceDescription);
router.post('/generate-summary', protect, generateSummary);
router.post('/enhance-portfolio', protect, enhancePortfolio);

module.exports = router;
