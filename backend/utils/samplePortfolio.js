/**
 * Sample Portfolio Data Generator
 */

const generateSamplePortfolio = (userId, userEmail, userName) => ({
  user: userId,
  
  personalInfo: {
    fullName: userName || 'John Doe',
    title: 'Full Stack Developer & UI/UX Designer',
    bio: 'Passionate software developer with 5+ years of experience building modern web applications. Specialized in React, Node.js, and cloud technologies.',
    aiEnhancedBio: 'Results-driven Full Stack Developer with expertise in creating scalable, user-centric applications. Proven track record of delivering high-quality solutions using cutting-edge technologies.',
    email: userEmail,
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    profileImage: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userName || 'John Doe') + '&size=200&background=3B82F6&color=fff',
  },

  skills: [
    { name: 'JavaScript', level: 'Expert', category: 'Technical' },
    { name: 'React.js', level: 'Expert', category: 'Technical' },
    { name: 'Node.js', level: 'Advanced', category: 'Technical' },
    { name: 'MongoDB', level: 'Advanced', category: 'Technical' },
    { name: 'TypeScript', level: 'Advanced', category: 'Technical' },
    { name: 'Python', level: 'Intermediate', category: 'Technical' },
    { name: 'Docker', level: 'Intermediate', category: 'Technical' },
    { name: 'AWS', level: 'Intermediate', category: 'Technical' },
    { name: 'UI/UX Design', level: 'Advanced', category: 'Design' },
    { name: 'Figma', level: 'Advanced', category: 'Design' },
    { name: 'Team Leadership', level: 'Advanced', category: 'Soft Skills' },
    { name: 'Communication', level: 'Expert', category: 'Soft Skills' },
  ],

  education: [
    {
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      startDate: new Date('2015-09-01'),
      endDate: new Date('2019-05-15'),
      description: 'Graduated with honors. Focus on Software Engineering and AI.',
    },
    {
      institution: 'Stanford Online',
      degree: 'Professional Certificate',
      field: 'Machine Learning',
      startDate: new Date('2020-01-01'),
      endDate: new Date('2020-06-01'),
      description: 'Completed advanced ML specialization.',
    },
  ],

  experience: [
    {
      company: 'TechCorp Inc.',
      position: 'Senior Full Stack Developer',
      location: 'San Francisco, CA',
      startDate: new Date('2021-03-01'),
      current: true,
      description: 'Leading development of microservices architecture. Mentoring junior developers and conducting code reviews.',
      achievements: [
        'Reduced API response time by 40%',
        'Led migration to microservices architecture',
        'Mentored 5 junior developers',
      ],
    },
    {
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      location: 'Remote',
      startDate: new Date('2019-07-01'),
      endDate: new Date('2021-02-28'),
      current: false,
      description: 'Built and maintained multiple client-facing applications using MERN stack.',
      achievements: [
        'Developed 3 production applications from scratch',
        'Improved code coverage from 30% to 85%',
      ],
    },
  ],

  projects: [
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce platform with payment integration, real-time inventory, and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      liveUrl: 'https://example-ecommerce.com',
      githubUrl: 'https://github.com/johndoe/ecommerce',
      featured: true,
      aiEnhancedDescription: 'Architected and developed a comprehensive e-commerce solution handling 10K+ daily transactions with 99.9% uptime.',
    },
    {
      title: 'Task Management App',
      description: 'Real-time collaborative task management application with team features.',
      technologies: ['React', 'Firebase', 'Material-UI', 'WebSocket'],
      liveUrl: 'https://example-tasks.com',
      githubUrl: 'https://github.com/johndoe/taskapp',
      featured: true,
      aiEnhancedDescription: 'Built a real-time collaboration platform used by 50+ teams to streamline project workflows.',
    },
    {
      title: 'Weather Dashboard',
      description: 'Beautiful weather dashboard with charts and forecasts.',
      technologies: ['React', 'Chart.js', 'OpenWeather API', 'Tailwind CSS'],
      liveUrl: 'https://example-weather.com',
      githubUrl: 'https://github.com/johndoe/weather',
      featured: false,
      aiEnhancedDescription: 'Designed an intuitive weather visualization tool with interactive charts and 7-day forecasts.',
    },
  ],

  certifications: [
    {
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: new Date('2022-06-15'),
      credentialUrl: 'https://aws.amazon.com/certification',
    },
    {
      name: 'MongoDB Certified Developer',
      issuer: 'MongoDB Inc.',
      date: new Date('2021-09-20'),
      credentialUrl: 'https://university.mongodb.com',
    },
  ],

  socialLinks: {
    github: 'https://github.com/johndoe',
    linkedin: 'https://linkedin.com/in/johndoe',
    twitter: 'https://twitter.com/johndoe',
    website: 'https://johndoe.com',
  },

  settings: {
    theme: 'modern',
    primaryColor: '#3B82F6',
    secondaryColor: '#10B981',
    fontFamily: 'Inter',
    layout: 'single-page',
  },

  isPublished: true,
  slug: userName ? userName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-portfolio' : 'sample-portfolio',
});

module.exports = { generateSamplePortfolio };
