/**
 * Portfolio Model
 * Defines the schema for user portfolio data
 */

const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  
  // Personal Information
  personalInfo: {
    fullName: { type: String, required: true },
    title: { type: String, default: '' },
    bio: { type: String, default: '' },
    aiEnhancedBio: { type: String, default: '' },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    profileImage: { type: String, default: '' },
  },

  // Skills
  skills: [{
    name: { type: String, required: true },
    level: { 
      type: String, 
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
      default: 'Intermediate'
    },
    category: { 
      type: String,
      enum: ['Technical', 'Design', 'Soft Skills', 'Languages', 'Other'],
      default: 'Technical'
    },
  }],

  // Education
  education: [{
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    field: { type: String, default: '' },
    startDate: { type: Date },
    endDate: { type: Date },
    description: { type: String, default: '' },
    aiEnhancedDescription: { type: String, default: '' },
    isCurrentlyStudying: { type: Boolean, default: false },
  }],

  // Projects
  projects: [{
    title: { type: String, required: true },
    description: { type: String, required: true },
    aiEnhancedDescription: { type: String, default: '' },
    technologies: [{ type: String }],
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    startDate: { type: Date },
    endDate: { type: Date },
    isFeatured: { type: Boolean, default: false },
  }],

  // Work Experience
  experience: [{
    company: { type: String, required: true },
    position: { type: String, required: true },
    location: { type: String, default: '' },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    isCurrentlyWorking: { type: Boolean, default: false },
    description: { type: String, default: '' },
    aiEnhancedDescription: { type: String, default: '' },
    achievements: [{ type: String }],
  }],

  // Social Links
  socialLinks: {
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' },
    portfolio: { type: String, default: '' },
    behance: { type: String, default: '' },
    dribbble: { type: String, default: '' },
    medium: { type: String, default: '' },
    youtube: { type: String, default: '' },
    website: { type: String, default: '' },
  },

  // Theme and Layout Settings
  settings: {
    theme: {
      type: String,
      enum: ['modern', 'classic', 'minimal', 'creative', 'professional'],
      default: 'modern',
    },
    primaryColor: { type: String, default: '#3B82F6' },
    secondaryColor: { type: String, default: '#10B981' },
    fontFamily: {
      type: String,
      enum: ['Inter', 'Roboto', 'Poppins', 'Playfair Display', 'Montserrat'],
      default: 'Inter',
    },
    layout: {
      type: String,
      enum: ['single-page', 'multi-page', 'sidebar'],
      default: 'single-page',
    },
  },

  // Metadata
  isPublished: { type: Boolean, default: false },
  slug: { type: String, unique: true, sparse: true },
  views: { type: Number, default: 0 },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update the updatedAt field before saving
portfolioSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Generate slug from full name if not exists
portfolioSchema.pre('save', function(next) {
  if (!this.slug && this.personalInfo.fullName) {
    this.slug = this.personalInfo.fullName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Math.random().toString(36).substr(2, 9);
  }
  next();
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
