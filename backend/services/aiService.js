/**
 * AI Service
 * Handles OpenAI API integration for content enhancement
 */

const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Enhance content using OpenAI
 * @param {string} content - Original content to enhance
 * @param {string} type - Type of content (bio, project, experience, education)
 * @returns {Promise<string>} Enhanced content
 */
const enhanceContent = async (content, type = 'general') => {
  try {
    const prompts = {
      bio: `Enhance this professional bio to be more compelling and professional. Keep it concise (2-3 sentences) and impactful. Original bio: "${content}"`,
      
      project: `Enhance this project description to be more professional and highlight key achievements. Focus on impact and technical skills demonstrated. Keep it under 150 words. Original description: "${content}"`,
      
      experience: `Enhance this work experience description to be more professional and achievement-focused. Use action verbs and quantify results where possible. Keep it concise. Original description: "${content}"`,
      
      education: `Enhance this education description to highlight key learnings and achievements. Keep it professional and concise. Original description: "${content}"`,
      
      general: `Enhance this content to be more professional and compelling: "${content}"`,
    };

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional resume and portfolio writer. Enhance the given content to be more professional, compelling, and achievement-focused. Maintain authenticity and do not add false information.',
        },
        {
          role: 'user',
          content: prompts[type] || prompts.general,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API error:', error);
    
    // Fallback if OpenAI fails
    if (error.code === 'invalid_api_key' || !process.env.OPENAI_API_KEY) {
      console.warn('OpenAI API key not configured, returning original content');
      return content;
    }
    
    throw new Error('Failed to enhance content with AI');
  }
};

/**
 * Generate a comprehensive portfolio summary
 * @param {Object} portfolio - Portfolio object
 * @returns {Promise<string>} Generated summary
 */
const generatePortfolioSummary = async (portfolio) => {
  try {
    const skillsList = portfolio.skills.map(s => s.name).join(', ');
    const projectCount = portfolio.projects.length;
    const experienceYears = calculateExperienceYears(portfolio.experience);

    const prompt = `Generate a compelling 3-sentence professional summary for a portfolio with the following details:
    - Skills: ${skillsList}
    - ${projectCount} projects completed
    - ${experienceYears} years of experience
    - Current title: ${portfolio.personalInfo.title || 'Professional'}
    
    Make it engaging and highlight the person's strengths.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional resume writer creating compelling portfolio summaries.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 200,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Generate summary error:', error);
    
    if (error.code === 'invalid_api_key' || !process.env.OPENAI_API_KEY) {
      return `Passionate ${portfolio.personalInfo.title || 'professional'} with expertise in ${portfolio.skills.slice(0, 3).map(s => s.name).join(', ')}. Proven track record with ${portfolio.projects.length} successful projects.`;
    }
    
    throw new Error('Failed to generate portfolio summary');
  }
};

/**
 * Calculate years of experience from experience array
 */
const calculateExperienceYears = (experiences) => {
  if (!experiences || experiences.length === 0) return 0;

  let totalMonths = 0;
  experiences.forEach(exp => {
    const start = new Date(exp.startDate);
    const end = exp.isCurrentlyWorking ? new Date() : new Date(exp.endDate);
    const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    totalMonths += months;
  });

  return Math.round(totalMonths / 12);
};

module.exports = {
  enhanceContent,
  generatePortfolioSummary,
};
