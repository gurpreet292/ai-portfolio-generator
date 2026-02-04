/**
 * Export Service
 * Handles portfolio export to HTML/CSS and PDF
 */

const puppeteer = require('puppeteer');
const Handlebars = require('handlebars');

/**
 * Generate HTML template for portfolio
 */
const generateHTML = async (portfolio) => {
  const template = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{personalInfo.fullName}} - Portfolio</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: #f4f4f4;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
        }
        
        header {
            background: {{settings.primaryColor}};
            color: white;
            padding: 3rem 2rem;
            text-align: center;
        }
        
        header h1 {
            font-size: 2.5rem;
            margin-bottom: 0.5rem;
        }
        
        header h2 {
            font-size: 1.5rem;
            font-weight: 300;
            margin-bottom: 1rem;
        }
        
        header p {
            font-size: 1.1rem;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .contact-info {
            display: flex;
            justify-content: center;
            gap: 2rem;
            margin-top: 1rem;
            flex-wrap: wrap;
        }
        
        .contact-info a {
            color: white;
            text-decoration: none;
        }
        
        section {
            padding: 2rem;
        }
        
        section h2 {
            color: {{settings.primaryColor}};
            font-size: 2rem;
            margin-bottom: 1.5rem;
            border-bottom: 3px solid {{settings.secondaryColor}};
            padding-bottom: 0.5rem;
        }
        
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1rem;
        }
        
        .skill-item {
            background: #f8f9fa;
            padding: 1rem;
            border-radius: 8px;
            border-left: 4px solid {{settings.primaryColor}};
        }
        
        .skill-name {
            font-weight: 600;
            display: block;
            margin-bottom: 0.25rem;
        }
        
        .skill-level {
            color: #666;
            font-size: 0.9rem;
        }
        
        .project-card, .experience-item, .education-item {
            background: #f8f9fa;
            padding: 1.5rem;
            margin-bottom: 1.5rem;
            border-radius: 8px;
            border-left: 4px solid {{settings.secondaryColor}};
        }
        
        .project-card h3, .experience-item h3, .education-item h3 {
            color: {{settings.primaryColor}};
            margin-bottom: 0.5rem;
        }
        
        .tech-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-top: 1rem;
        }
        
        .tech-tag {
            background: {{settings.primaryColor}};
            color: white;
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.85rem;
        }
        
        .project-links, .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .project-links a, .social-links a {
            color: {{settings.primaryColor}};
            text-decoration: none;
            font-weight: 500;
        }
        
        .date-range {
            color: #666;
            font-style: italic;
            margin-bottom: 0.5rem;
        }
        
        footer {
            background: #333;
            color: white;
            text-align: center;
            padding: 2rem;
        }
        
        @media print {
            body {
                background: white;
            }
            .container {
                box-shadow: none;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>{{personalInfo.fullName}}</h1>
            <h2>{{personalInfo.title}}</h2>
            <p>{{#if personalInfo.aiEnhancedBio}}{{personalInfo.aiEnhancedBio}}{{else}}{{personalInfo.bio}}{{/if}}</p>
            <div class="contact-info">
                <span>📧 {{personalInfo.email}}</span>
                {{#if personalInfo.phone}}<span>📱 {{personalInfo.phone}}</span>{{/if}}
                {{#if personalInfo.location}}<span>📍 {{personalInfo.location}}</span>{{/if}}
            </div>
        </header>

        {{#if skills.length}}
        <section class="skills">
            <h2>Skills</h2>
            <div class="skills-grid">
                {{#each skills}}
                <div class="skill-item">
                    <span class="skill-name">{{this.name}}</span>
                    <span class="skill-level">{{this.level}}</span>
                </div>
                {{/each}}
            </div>
        </section>
        {{/if}}

        {{#if projects.length}}
        <section class="projects">
            <h2>Projects</h2>
            {{#each projects}}
            <div class="project-card">
                <h3>{{this.title}}</h3>
                <p>{{#if this.aiEnhancedDescription}}{{this.aiEnhancedDescription}}{{else}}{{this.description}}{{/if}}</p>
                {{#if this.technologies.length}}
                <div class="tech-tags">
                    {{#each this.technologies}}
                    <span class="tech-tag">{{this}}</span>
                    {{/each}}
                </div>
                {{/if}}
                <div class="project-links">
                    {{#if this.liveUrl}}<a href="{{this.liveUrl}}" target="_blank">🔗 Live Demo</a>{{/if}}
                    {{#if this.githubUrl}}<a href="{{this.githubUrl}}" target="_blank">💻 GitHub</a>{{/if}}
                </div>
            </div>
            {{/each}}
        </section>
        {{/if}}

        {{#if experience.length}}
        <section class="experience">
            <h2>Experience</h2>
            {{#each experience}}
            <div class="experience-item">
                <h3>{{this.position}}</h3>
                <h4>{{this.company}} {{#if this.location}}• {{this.location}}{{/if}}</h4>
                <p class="date-range">
                    {{formatDate this.startDate}} - {{#if this.isCurrentlyWorking}}Present{{else}}{{formatDate this.endDate}}{{/if}}
                </p>
                <p>{{#if this.aiEnhancedDescription}}{{this.aiEnhancedDescription}}{{else}}{{this.description}}{{/if}}</p>
            </div>
            {{/each}}
        </section>
        {{/if}}

        {{#if education.length}}
        <section class="education">
            <h2>Education</h2>
            {{#each education}}
            <div class="education-item">
                <h3>{{this.degree}} {{#if this.field}}in {{this.field}}{{/if}}</h3>
                <h4>{{this.institution}}</h4>
                <p class="date-range">
                    {{formatDate this.startDate}} - {{#if this.isCurrentlyStudying}}Present{{else}}{{formatDate this.endDate}}{{/if}}
                </p>
                {{#if this.description}}<p>{{this.description}}</p>{{/if}}
            </div>
            {{/each}}
        </section>
        {{/if}}

        <footer>
            <div class="social-links">
                {{#if socialLinks.github}}<a href="{{socialLinks.github}}">GitHub</a>{{/if}}
                {{#if socialLinks.linkedin}}<a href="{{socialLinks.linkedin}}">LinkedIn</a>{{/if}}
                {{#if socialLinks.twitter}}<a href="{{socialLinks.twitter}}">Twitter</a>{{/if}}
                {{#if socialLinks.website}}<a href="{{socialLinks.website}}">Website</a>{{/if}}
            </div>
            <p style="margin-top: 1rem;">&copy; ${new Date().getFullYear()} {{personalInfo.fullName}}. All rights reserved.</p>
        </footer>
    </div>
</body>
</html>
  `;

  // Register Handlebars helper for date formatting
  Handlebars.registerHelper('formatDate', function(date) {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  });

  const compiledTemplate = Handlebars.compile(template);
  return compiledTemplate(portfolio);
};

/**
 * Generate PDF from portfolio
 */
const generatePDF = async (portfolio) => {
  try {
    const html = await generateHTML(portfolio);

    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px',
      },
    });

    await browser.close();

    return pdfBuffer;
  } catch (error) {
    console.error('PDF generation error:', error);
    throw new Error('Failed to generate PDF');
  }
};

module.exports = {
  generateHTML,
  generatePDF,
};
