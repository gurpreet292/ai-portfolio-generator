/**
 * Dashboard Page
 * Main dashboard showing portfolio overview and quick actions
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import portfolioService from '../services/portfolioService';
import { toast } from 'react-toastify';
import {
  Edit,
  Eye,
  FileDown,
  Share2,
  Plus,
  Briefcase,
  GraduationCap,
  Code,
  Sparkles,
} from 'lucide-react';
import StatsCard from '../components/shared/StatsCard';

const Dashboard = () => {
  const { user } = useAuth();
  const { portfolio, loading, fetchPortfolio } = usePortfolio();
  const [loadingSample, setLoadingSample] = React.useState(false);

  const handleLoadSample = async () => {
    if (window.confirm('This will replace your current portfolio with sample data. Continue?')) {
      try {
        setLoadingSample(true);
        console.log('Loading sample data...');
        const response = await portfolioService.loadSampleData();
        console.log('Sample data loaded:', response);
        // Force refetch to update state
        await fetchPortfolio();
        toast.success('Sample portfolio loaded successfully!');
        // Reload page to ensure all components get fresh data
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } catch (error) {
        console.error('Load sample error details:', error);
        console.error('Error response:', error.response);
        toast.error(error.response?.data?.message || 'Failed to load sample data');
      } finally {
        setLoadingSample(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-6 md:py-8 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 md:mb-8 animate-slide-in-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Manage your portfolio and showcase your work
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
          <Link
            to="/editor"
            className="card hover:shadow-xl transition-all duration-300 flex items-center space-x-3 group hover:scale-105 border-l-4 border-blue-500"
          >
            <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition">
              <Edit className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm sm:text-base">Edit Portfolio</p>
              <p className="text-xs sm:text-sm text-gray-600">Update your info</p>
            </div>
          </Link>

          <Link
            to="/preview"
            className="card hover:shadow-xl transition-all duration-300 flex items-center space-x-3 group hover:scale-105 border-l-4 border-green-500"
          >
            <div className="p-3 bg-green-50 rounded-lg group-hover:bg-green-100 transition">
              <Eye className="text-green-600" size={24} />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm sm:text-base">Preview</p>
              <p className="text-xs sm:text-sm text-gray-600">View your portfolio</p>
            </div>
          </Link>

          <Link
            to="/preview"
            className="card hover:shadow-xl transition-all duration-300 flex items-center space-x-3 group hover:scale-105 border-l-4 border-purple-500"
          >
            <div className="p-3 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition">
              <FileDown className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm sm:text-base">Export</p>
              <p className="text-xs sm:text-sm text-gray-600">Download files</p>
            </div>
          </Link>

          <button className="card hover:shadow-xl transition-all duration-300 flex items-center space-x-3 text-left group hover:scale-105 border-l-4 border-orange-500">
            <div className="p-3 bg-orange-50 rounded-lg group-hover:bg-orange-100 transition">
              <Share2 className="text-orange-600" size={24} />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm sm:text-base">Share</p>
              <p className="text-xs sm:text-sm text-gray-600">Share your portfolio</p>
            </div>
          </button>

          <button 
            onClick={handleLoadSample}
            disabled={loadingSample}
            className="card hover:shadow-xl transition-all duration-300 flex items-center space-x-3 text-left group hover:scale-105 border-l-4 border-pink-500 disabled:opacity-50"
          >
            <div className="p-3 bg-pink-50 rounded-lg group-hover:bg-pink-100 transition">
              <Sparkles className="text-pink-600" size={24} />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm sm:text-base">
                {loadingSample ? 'Loading...' : 'Load Sample'}
              </p>
              <p className="text-xs sm:text-sm text-gray-600">Fill with demo data</p>
            </div>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard 
            title="Projects" 
            value={portfolio?.projects?.length || 0} 
            icon={Code}
            color="blue"
            delay={100}
          />
          <StatsCard 
            title="Experience" 
            value={portfolio?.experience?.length || 0} 
            icon={Briefcase}
            color="green"
            delay={200}
          />
          <StatsCard 
            title="Education" 
            value={portfolio?.education?.length || 0} 
            icon={GraduationCap}
            color="purple"
            delay={300}
          />
          <StatsCard 
            title="Skills" 
            value={portfolio?.skills?.length || 0} 
            icon={Sparkles}
            color="orange"
            delay={400}
          />
        </div>

        {/* Recent Projects */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Projects</h2>
            <Link
              to="/editor"
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
            >
              <Plus size={20} />
              <span>Add Project</span>
            </Link>
          </div>

          {portfolio?.projects && portfolio.projects.length > 0 ? (
            <div className="space-y-4">
              {portfolio.projects.slice(0, 3).map((project) => (
                <div
                  key={project._id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {project.description.substring(0, 150)}...
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies?.slice(0, 5).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Code className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 mb-4">No projects yet</p>
              <Link
                to="/editor"
                className="inline-flex items-center space-x-2 btn btn-primary"
              >
                <Plus size={20} />
                <span>Add Your First Project</span>
              </Link>
            </div>
          )}
        </div>

        {/* Portfolio Status */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Portfolio Status
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Personal Information</span>
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  portfolio?.personalInfo?.fullName
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
              >
                {portfolio?.personalInfo?.fullName ? 'Complete' : 'Incomplete'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Published</span>
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  portfolio?.isPublished
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {portfolio?.isPublished ? 'Yes' : 'No'}
              </span>
            </div>
            {portfolio?.slug && (
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Portfolio URL</span>
                <a
                  href={`/portfolio/${portfolio.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  View Public Portfolio
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
