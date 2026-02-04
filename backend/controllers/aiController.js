/**
 * AI Controller
 * Handles AI-powered content enhancement using OpenAI
 */

const { enhanceContent, generatePortfolioSummary } = require('../services/aiService');
const Portfolio = require('../models/Portfolio');

/**
 * @desc    Enhance bio using AI
 * @route   POST /api/ai/enhance-bio
 * @access  Private
 */
const enhanceBio = async (req, res) => {
  try {
    const { bio } = req.body;

    if (!bio || bio.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Bio content is required',
      });
    }

    const enhancedBio = await enhanceContent(bio, 'bio');

    res.status(200).json({
      success: true,
      data: {
        original: bio,
        enhanced: enhancedBio,
      },
    });
  } catch (error) {
    console.error('Enhance bio error:', error);
    res.status(500).json({
      success: false,
      message: 'Error enhancing bio',
      error: error.message,
    });
  }
};

/**
 * @desc    Enhance project description using AI
 * @route   POST /api/ai/enhance-project
 * @access  Private
 */
const enhanceProjectDescription = async (req, res) => {
  try {
    const { description, technologies } = req.body;

    if (!description || description.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Project description is required',
      });
    }

    const context = technologies ? `Technologies used: ${technologies.join(', ')}. ` : '';
    const enhancedDescription = await enhanceContent(
      context + description,
      'project'
    );

    res.status(200).json({
      success: true,
      data: {
        original: description,
        enhanced: enhancedDescription,
      },
    });
  } catch (error) {
    console.error('Enhance project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error enhancing project description',
      error: error.message,
    });
  }
};

/**
 * @desc    Enhance experience description using AI
 * @route   POST /api/ai/enhance-experience
 * @access  Private
 */
const enhanceExperienceDescription = async (req, res) => {
  try {
    const { description, position, company } = req.body;

    if (!description || description.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Experience description is required',
      });
    }

    const context = `Position: ${position} at ${company}. `;
    const enhancedDescription = await enhanceContent(
      context + description,
      'experience'
    );

    res.status(200).json({
      success: true,
      data: {
        original: description,
        enhanced: enhancedDescription,
      },
    });
  } catch (error) {
    console.error('Enhance experience error:', error);
    res.status(500).json({
      success: false,
      message: 'Error enhancing experience description',
      error: error.message,
    });
  }
};

/**
 * @desc    Generate portfolio summary using AI
 * @route   POST /api/ai/generate-summary
 * @access  Private
 */
const generateSummary = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    const summary = await generatePortfolioSummary(portfolio);

    res.status(200).json({
      success: true,
      data: {
        summary,
      },
    });
  } catch (error) {
    console.error('Generate summary error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating summary',
      error: error.message,
    });
  }
};

/**
 * @desc    Batch enhance portfolio content
 * @route   POST /api/ai/enhance-portfolio
 * @access  Private
 */
const enhancePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    const enhancements = {};

    // Enhance bio if exists
    if (portfolio.personalInfo.bio) {
      enhancements.bio = await enhanceContent(
        portfolio.personalInfo.bio,
        'bio'
      );
      portfolio.personalInfo.aiEnhancedBio = enhancements.bio;
    }

    // Enhance project descriptions
    if (portfolio.projects && portfolio.projects.length > 0) {
      enhancements.projects = [];
      for (const project of portfolio.projects) {
        if (project.description) {
          const enhanced = await enhanceContent(
            project.description,
            'project'
          );
          project.aiEnhancedDescription = enhanced;
          enhancements.projects.push({
            id: project._id,
            original: project.description,
            enhanced,
          });
        }
      }
    }

    // Enhance experience descriptions
    if (portfolio.experience && portfolio.experience.length > 0) {
      enhancements.experience = [];
      for (const exp of portfolio.experience) {
        if (exp.description) {
          const enhanced = await enhanceContent(
            exp.description,
            'experience'
          );
          exp.aiEnhancedDescription = enhanced;
          enhancements.experience.push({
            id: exp._id,
            original: exp.description,
            enhanced,
          });
        }
      }
    }

    await portfolio.save();

    res.status(200).json({
      success: true,
      message: 'Portfolio content enhanced successfully',
      data: { enhancements },
    });
  } catch (error) {
    console.error('Enhance portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Error enhancing portfolio',
      error: error.message,
    });
  }
};

module.exports = {
  enhanceBio,
  enhanceProjectDescription,
  enhanceExperienceDescription,
  generateSummary,
  enhancePortfolio,
};
