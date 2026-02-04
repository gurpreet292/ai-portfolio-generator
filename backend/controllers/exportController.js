/**
 * Export Controller
 * Handles portfolio export functionality (HTML/CSS, PDF)
 */

const Portfolio = require('../models/Portfolio');
const { generateHTML, generatePDF } = require('../services/exportService');

/**
 * @desc    Export portfolio as HTML/CSS
 * @route   GET /api/portfolio/export/html
 * @access  Private
 */
const exportHTML = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    const html = await generateHTML(portfolio);

    res.status(200).json({
      success: true,
      data: {
        html,
        fileName: `${portfolio.personalInfo.fullName.replace(/\s+/g, '_')}_portfolio.html`,
      },
    });
  } catch (error) {
    console.error('Export HTML error:', error);
    res.status(500).json({
      success: false,
      message: 'Error exporting portfolio as HTML',
      error: error.message,
    });
  }
};

/**
 * @desc    Export portfolio as PDF
 * @route   GET /api/portfolio/export/pdf
 * @access  Private
 */
const exportPDF = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    const pdfBuffer = await generatePDF(portfolio);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${portfolio.personalInfo.fullName.replace(/\s+/g, '_')}_portfolio.pdf"`
    );

    res.send(pdfBuffer);
  } catch (error) {
    console.error('Export PDF error:', error);
    res.status(500).json({
      success: false,
      message: 'Error exporting portfolio as PDF',
      error: error.message,
    });
  }
};

/**
 * @desc    Get React template code
 * @route   GET /api/portfolio/export/react
 * @access  Private
 */
const exportReact = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    const reactCode = generateReactTemplate(portfolio);

    res.status(200).json({
      success: true,
      data: {
        code: reactCode,
        fileName: 'Portfolio.jsx',
      },
    });
  } catch (error) {
    console.error('Export React error:', error);
    res.status(500).json({
      success: false,
      message: 'Error exporting React template',
      error: error.message,
    });
  }
};

/**
 * Generate React component template
 */
const generateReactTemplate = (portfolio) => {
  return `import React from 'react';

const Portfolio = () => {
  const portfolioData = ${JSON.stringify(portfolio, null, 2)};

  return (
    <div className="portfolio">
      <header className="portfolio-header">
        <h1>{portfolioData.personalInfo.fullName}</h1>
        <h2>{portfolioData.personalInfo.title}</h2>
        <p>{portfolioData.personalInfo.aiEnhancedBio || portfolioData.personalInfo.bio}</p>
      </header>

      <section className="portfolio-skills">
        <h2>Skills</h2>
        <div className="skills-grid">
          {portfolioData.skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="portfolio-projects">
        <h2>Projects</h2>
        {portfolioData.projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.aiEnhancedDescription || project.description}</p>
            <div className="project-tech">
              {project.technologies.map((tech, i) => (
                <span key={i} className="tech-tag">{tech}</span>
              ))}
            </div>
            {project.liveUrl && <a href={project.liveUrl}>Live Demo</a>}
            {project.githubUrl && <a href={project.githubUrl}>GitHub</a>}
          </div>
        ))}
      </section>

      <section className="portfolio-experience">
        <h2>Experience</h2>
        {portfolioData.experience.map((exp, index) => (
          <div key={index} className="experience-item">
            <h3>{exp.position}</h3>
            <h4>{exp.company}</h4>
            <p className="experience-dates">
              {new Date(exp.startDate).toLocaleDateString()} - 
              {exp.isCurrentlyWorking ? 'Present' : new Date(exp.endDate).toLocaleDateString()}
            </p>
            <p>{exp.aiEnhancedDescription || exp.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Portfolio;
`;
};

module.exports = {
  exportHTML,
  exportPDF,
  exportReact,
};
