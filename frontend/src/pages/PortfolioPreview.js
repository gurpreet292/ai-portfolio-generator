/**
 * Portfolio Preview Page
 * Shows live preview of the portfolio
 */

import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import portfolioService from '../services/portfolioService';
import { Download, FileCode, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';
import CopyLinkButton from '../components/shared/CopyLinkButton';
import ShareButtons from '../components/shared/ShareButtons';
import QRCodeGenerator from '../components/shared/QRCodeGenerator';

const PortfolioPreview = () => {
  const { portfolio, loading, fetchPortfolio } = usePortfolio();
  const [exporting, setExporting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Auto-refresh when component mounts
  useEffect(() => {
    const loadData = async () => {
      console.log('PortfolioPreview: Fetching portfolio data...');
      await fetchPortfolio();
      console.log('PortfolioPreview: Portfolio data fetched');
    };
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debug log when portfolio changes
  useEffect(() => {
    console.log('PortfolioPreview: Portfolio updated:', portfolio);
    if (portfolio) {
      console.log('Skills count:', portfolio.skills?.length || 0);
      console.log('Projects count:', portfolio.projects?.length || 0);
      console.log('Personal Info:', portfolio.personalInfo);
    }
  }, [portfolio]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchPortfolio();
      toast.success('Portfolio refreshed!');
    } catch (error) {
      toast.error('Failed to refresh');
    } finally {
      setRefreshing(false);
    }
  };

  const handleExportHTML = async () => {
    try {
      setExporting(true);
      const response = await portfolioService.exportHTML();
      const blob = new Blob([response.data.html], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = response.data.fileName;
      a.click();
      toast.success('HTML exported successfully!');
    } catch (error) {
      toast.error('Failed to export HTML');
    } finally {
      setExporting(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      setExporting(true);
      const blob = await portfolioService.exportPDF();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${portfolio?.personalInfo?.fullName}_portfolio.pdf`;
      a.click();
      toast.success('PDF exported successfully!');
    } catch (error) {
      toast.error('Failed to export PDF');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your portfolio...</p>
        </div>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No portfolio data found. Please create your portfolio first.</p>
          <p className="text-sm text-gray-500 mb-4">Portfolio state: {JSON.stringify({loading, hasPortfolio: !!portfolio})}</p>
          <div className="space-x-3">
            <button 
              onClick={async () => {
                console.log('Manual refresh triggered');
                await fetchPortfolio();
              }}
              className="btn btn-primary"
            >
              🔄 Force Reload Data
            </button>
            <a href="/dashboard" className="btn btn-secondary">Go to Dashboard</a>
            <a href="/editor" className="btn btn-secondary">Go to Editor</a>
          </div>
        </div>
      </div>
    );
  }

  const { personalInfo = {}, skills = [], projects = [], experience = [], education = [], settings = {} } = portfolio || {};

  return (
    <div className="min-h-screen bg-gray-50 animate-fade-in">
      {/* Export Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 md:py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
            <div>
              <h2 className="text-lg md:text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Portfolio Preview</h2>
              <p className="text-xs md:text-sm text-gray-600">See how your portfolio looks</p>
            </div>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center justify-center space-x-2 btn btn-secondary text-sm disabled:opacity-50"
                title="Refresh preview"
              >
                <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
                <span>Refresh</span>
              </button>
              <CopyLinkButton portfolioSlug={portfolio?.slug || 'preview'} />
              <QRCodeGenerator portfolioSlug={portfolio?.slug || 'preview'} />
              <button
                onClick={handleExportHTML}
                disabled={exporting}
                className="flex items-center justify-center space-x-2 btn btn-secondary text-sm disabled:opacity-50"
              >
                <FileCode size={16} />
                <span>HTML</span>
              </button>
              <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="flex items-center justify-center space-x-2 btn btn-primary text-sm disabled:opacity-50"
              >
                <Download size={16} />
                <span>PDF</span>
              </button>
            </div>
          </div>
          <div className="flex justify-center sm:justify-end">
            <ShareButtons 
              portfolioSlug={portfolio?.slug || 'preview'} 
              title={`Check out ${portfolio?.personalInfo?.fullName || 'my'}'s portfolio!`}
            />
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="py-8">
        <div
          className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden"
          style={{
            fontFamily: settings?.fontFamily || 'Inter',
          }}
        >
          {/* Header */}
          <header
            className="text-white px-6 md:px-8 py-10 md:py-12 text-center"
            style={{ backgroundColor: settings?.primaryColor || '#3B82F6' }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">{personalInfo?.fullName}</h1>
            <h2 className="text-lg sm:text-xl md:text-2xl font-light mb-4">{personalInfo?.title}</h2>
            <p className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {personalInfo?.aiEnhancedBio || personalInfo?.bio}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:gap-6 text-sm md:text-base">
              <span className="flex items-center">📧 {personalInfo?.email}</span>
              {personalInfo?.phone && <span className="flex items-center">📱 {personalInfo?.phone}</span>}
              {personalInfo?.location && <span className="flex items-center">📍 {personalInfo?.location}</span>}
            </div>
          </header>

          {/* Skills */}
          {skills && skills.length > 0 && (
            <section className="px-6 md:px-8 py-8">
              <h2
                className="text-2xl md:text-3xl font-bold mb-6"
                style={{ color: settings?.primaryColor || '#3B82F6' }}
              >
                Skills
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
                {skills.map((skill, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-semibold text-gray-900">{skill.name}</p>
                    <p className="text-sm text-gray-600">{skill.level}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <section className="px-6 md:px-8 py-8 bg-gray-50">
              <h2
                className="text-2xl md:text-3xl font-bold mb-6"
                style={{ color: settings?.primaryColor || '#3B82F6' }}
              >
                Projects
              </h2>
              <div className="space-y-4 md:space-y-6">
                {projects.map((project, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {project.aiEnhancedDescription || project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies?.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-white text-sm rounded-full"
                          style={{
                            backgroundColor: settings?.primaryColor || '#3B82F6',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          🔗 Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          💻 GitHub
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <section className="px-6 md:px-8 py-8">
              <h2
                className="text-2xl md:text-3xl font-bold mb-6"
                style={{ color: settings?.primaryColor || '#3B82F6' }}
              >
                Work Experience
              </h2>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4">
                    <h3 className="text-xl font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-gray-700 mb-2">{exp.company} • {exp.location}</p>
                    <p className="text-sm text-gray-600 mb-3">
                      {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                      {exp.isCurrentlyWorking ? ' Present' : (' ' + new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }))}
                    </p>
                    <p className="text-gray-700 mb-3">{exp.aiEnhancedDescription || exp.description}</p>
                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="list-disc list-inside space-y-1">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-gray-600">{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <section className="px-6 md:px-8 py-8 bg-gray-50">
              <h2
                className="text-2xl md:text-3xl font-bold mb-6"
                style={{ color: settings?.primaryColor || '#3B82F6' }}
              >
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-semibold text-gray-900">{edu.degree} in {edu.field}</h3>
                    <p className="text-gray-700 mb-2">{edu.institution}</p>
                    <p className="text-sm text-gray-600 mb-3">
                      {new Date(edu.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                      {edu.isCurrentlyStudying ? ' Present' : (' ' + new Date(edu.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }))}
                    </p>
                    {edu.description && (
                      <p className="text-gray-700">{edu.aiEnhancedDescription || edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Footer */}
          <footer className="bg-gray-900 text-white px-8 py-6 text-center">
            <p>&copy; {new Date().getFullYear()} {personalInfo?.fullName}</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPreview;
