/**
 * Public Portfolio Page
 * Displays published portfolios
 */

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Globe } from 'lucide-react';
import portfolioService from '../services/portfolioService';
import SkillsSection from '../components/portfolio/SkillsSection';
import ProjectsSection from '../components/portfolio/ProjectsSection';
import ExperienceSection from '../components/portfolio/ExperienceSection';
import EducationSection from '../components/portfolio/EducationSection';

const PublicPortfolio = () => {
  const { slug } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPortfolio();
  }, [slug]);

  const fetchPortfolio = async () => {
    try {
      const response = await portfolioService.getPortfolioBySlug(slug);
      setPortfolio(response.data.portfolio);
    } catch (error) {
      setError('Portfolio not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-gray-600">Portfolio not found</p>
        </div>
      </div>
    );
  }

  const { personalInfo, skills, projects, experience, education, socialLinks, settings } = portfolio;

  const getSocialIcon = (platform) => {
    const icons = {
      github: Github,
      linkedin: Linkedin,
      twitter: Twitter,
      website: Globe,
    };
    return icons[platform] || Globe;
  };

  return (
    <div
      className="min-h-screen bg-gray-50"
      style={{ fontFamily: settings?.fontFamily || 'Inter' }}
    >
      {/* Hero Header */}
      <header className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          {personalInfo?.profileImage && (
            <div className="mb-6">
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.fullName}
                className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-xl object-cover"
              />
            </div>
          )}
          <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
            {personalInfo?.fullName}
          </h1>
          <h2 className="text-2xl md:text-3xl font-light mb-6 text-blue-100">
            {personalInfo?.title}
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-8">
            {personalInfo?.aiEnhancedBio || personalInfo?.bio}
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {personalInfo?.email && (
              <a href={`mailto:${personalInfo.email}`} className="flex items-center space-x-2 hover:text-blue-200 transition-colors">
                <Mail size={20} />
                <span>{personalInfo.email}</span>
              </a>
            )}
            {personalInfo?.phone && (
              <a href={`tel:${personalInfo.phone}`} className="flex items-center space-x-2 hover:text-blue-200 transition-colors">
                <Phone size={20} />
                <span>{personalInfo.phone}</span>
              </a>
            )}
            {personalInfo?.location && (
              <div className="flex items-center space-x-2">
                <MapPin size={20} />
                <span>{personalInfo.location}</span>
              </div>
            )}
          </div>

          {/* Social Links */}
          {socialLinks && (
            <div className="flex justify-center space-x-4">
              {Object.entries(socialLinks).map(([platform, url]) => {
                if (!url) return null;
                const Icon = getSocialIcon(platform);
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all transform hover:scale-110"
                    title={platform}
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="relative">
        {settings?.showSkills !== false && <SkillsSection skills={skills} />}
        {settings?.showProjects !== false && <ProjectsSection projects={projects} />}
        {settings?.showExperience !== false && <ExperienceSection experience={experience} />}
        {settings?.showEducation !== false && <EducationSection education={education} />}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xl mb-2">
            {personalInfo?.fullName}
          </p>
          <p className="text-gray-400 mb-4">
            {personalInfo?.title}
          </p>
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} All rights reserved. Built with AI Portfolio Generator
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PublicPortfolio;
