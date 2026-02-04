/**
 * Portfolio Controller
 * Handles all portfolio-related operations (CRUD)
 */

const Portfolio = require('../models/Portfolio');
const { generateSamplePortfolio } = require('../utils/samplePortfolio');

/**
 * @desc    Get user's portfolio
 * @route   GET /api/portfolio
 * @access  Private
 */
const getPortfolio = async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ user: req.user._id });

    // Create portfolio with sample data if it doesn't exist
    if (!portfolio) {
      const sampleData = generateSamplePortfolio(
        req.user._id,
        req.user.email,
        req.user.name
      );
      
      // Generate unique slug with timestamp
      const baseSlug = req.user.name ? req.user.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'portfolio';
      sampleData.slug = `${baseSlug}-${Date.now()}`;
      
      portfolio = new Portfolio(sampleData);
      await portfolio.save();
    }

    res.status(200).json({
      success: true,
      data: { portfolio },
    });
  } catch (error) {
    console.error('Get portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching portfolio',
      error: error.message,
    });
  }
};

/**
 * @desc    Get portfolio by slug (public)
 * @route   GET /api/portfolio/public/:slug
 * @access  Public
 */
const getPortfolioBySlug = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ 
      slug: req.params.slug,
      isPublished: true 
    }).populate('user', 'name');

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found or not published',
      });
    }

    // Increment views
    portfolio.views += 1;
    await portfolio.save();

    res.status(200).json({
      success: true,
      data: { portfolio },
    });
  } catch (error) {
    console.error('Get portfolio by slug error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching portfolio',
      error: error.message,
    });
  }
};

/**
 * @desc    Update portfolio
 * @route   PUT /api/portfolio
 * @access  Private
 */
const updatePortfolio = async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ user: req.user._id });

    // Create portfolio with sample data if it doesn't exist
    if (!portfolio) {
      const sampleData = generateSamplePortfolio(
        req.user._id,
        req.user.email,
        req.user.name
      );
      portfolio = new Portfolio(sampleData);
    }

    // Update fields
    const allowedUpdates = [
      'personalInfo',
      'skills',
      'education',
      'projects',
      'experience',
      'socialLinks',
      'settings',
      'isPublished',
    ];

    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        portfolio[field] = req.body[field];
      }
    });

    await portfolio.save();

    res.status(200).json({
      success: true,
      message: 'Portfolio updated successfully',
      data: { portfolio },
    });
  } catch (error) {
    console.error('Update portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating portfolio',
      error: error.message,
    });
  }
};

/**
 * @desc    Add or update project
 * @route   POST /api/portfolio/project
 * @access  Private
 */
const addProject = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    portfolio.projects.push(req.body);
    await portfolio.save();

    res.status(201).json({
      success: true,
      message: 'Project added successfully',
      data: { portfolio },
    });
  } catch (error) {
    console.error('Add project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding project',
      error: error.message,
    });
  }
};

/**
 * @desc    Update project
 * @route   PUT /api/portfolio/project/:projectId
 * @access  Private
 */
const updateProject = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    const project = portfolio.projects.id(req.params.projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    Object.assign(project, req.body);
    await portfolio.save();

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: { portfolio },
    });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating project',
      error: error.message,
    });
  }
};

/**
 * @desc    Delete project
 * @route   DELETE /api/portfolio/project/:projectId
 * @access  Private
 */
const deleteProject = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    portfolio.projects = portfolio.projects.filter(
      (project) => project._id.toString() !== req.params.projectId
    );

    await portfolio.save();

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
      data: { portfolio },
    });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting project',
      error: error.message,
    });
  }
};

/**
 * @desc    Add experience
 * @route   POST /api/portfolio/experience
 * @access  Private
 */
const addExperience = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    portfolio.experience.push(req.body);
    await portfolio.save();

    res.status(201).json({
      success: true,
      message: 'Experience added successfully',
      data: { portfolio },
    });
  } catch (error) {
    console.error('Add experience error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding experience',
      error: error.message,
    });
  }
};

/**
 * @desc    Add education
 * @route   POST /api/portfolio/education
 * @access  Private
 */
const addEducation = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    portfolio.education.push(req.body);
    await portfolio.save();

    res.status(201).json({
      success: true,
      message: 'Education added successfully',
      data: { portfolio },
    });
  } catch (error) {
    console.error('Add education error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding education',
      error: error.message,
    });
  }
};

/**
 * @desc    Load sample portfolio data
 * @route   POST /api/portfolio/load-sample
 * @access  Private
 */
const loadSampleData = async (req, res) => {
  try {
    // Delete existing portfolio if any
    await Portfolio.findOneAndDelete({ user: req.user._id });

    // Create new portfolio with sample data
    const sampleData = generateSamplePortfolio(
      req.user._id,
      req.user.email,
      req.user.name
    );
    
    // Generate unique slug
    const baseSlug = req.user.name ? req.user.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'portfolio';
    const uniqueSlug = `${baseSlug}-${Date.now()}`;
    sampleData.slug = uniqueSlug;
    
    const portfolio = new Portfolio(sampleData);
    await portfolio.save();

    res.status(200).json({
      success: true,
      message: 'Sample portfolio loaded successfully!',
      data: { portfolio },
    });
  } catch (error) {
    console.error('Load sample data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error loading sample data',
      error: error.message,
    });
  }
};

module.exports = {
  getPortfolio,
  getPortfolioBySlug,
  updatePortfolio,
  addProject,
  updateProject,
  deleteProject,
  addExperience,
  addEducation,
  loadSampleData,
};
