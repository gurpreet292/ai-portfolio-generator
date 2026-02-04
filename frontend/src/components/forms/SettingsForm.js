/**
 * Settings Form Component
 */

import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save } from 'lucide-react';

const SettingsForm = ({ portfolio }) => {
  const { updatePortfolio } = usePortfolio();
  const [settings, setSettings] = useState({
    theme: 'modern',
    primaryColor: '#3B82F6',
    secondaryColor: '#10B981',
    fontFamily: 'Inter',
    layout: 'single-page',
  });
  const [socialLinks, setSocialLinks] = useState({
    github: '',
    linkedin: '',
    twitter: '',
    website: '',
  });
  const [isPublished, setIsPublished] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (portfolio) {
      if (portfolio.settings) setSettings(portfolio.settings);
      if (portfolio.socialLinks) setSocialLinks(portfolio.socialLinks);
      setIsPublished(portfolio.isPublished || false);
    }
  }, [portfolio]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updatePortfolio({ settings, socialLinks, isPublished });
    } catch (error) {
      console.error('Update error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Theme Settings */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Theme Settings</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Theme</label>
            <select
              value={settings.theme}
              onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
              className="input-field"
            >
              <option value="modern">Modern</option>
              <option value="classic">Classic</option>
              <option value="minimal">Minimal</option>
              <option value="creative">Creative</option>
              <option value="professional">Professional</option>
            </select>
          </div>

          <div>
            <label className="label">Layout</label>
            <select
              value={settings.layout}
              onChange={(e) => setSettings({ ...settings, layout: e.target.value })}
              className="input-field"
            >
              <option value="single-page">Single Page</option>
              <option value="multi-page">Multi Page</option>
              <option value="sidebar">Sidebar</option>
            </select>
          </div>

          <div>
            <label className="label">Primary Color</label>
            <input
              type="color"
              value={settings.primaryColor}
              onChange={(e) =>
                setSettings({ ...settings, primaryColor: e.target.value })
              }
              className="w-full h-10 rounded cursor-pointer"
            />
          </div>

          <div>
            <label className="label">Secondary Color</label>
            <input
              type="color"
              value={settings.secondaryColor}
              onChange={(e) =>
                setSettings({ ...settings, secondaryColor: e.target.value })
              }
              className="w-full h-10 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Links</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">GitHub</label>
            <input
              type="url"
              value={socialLinks.github}
              onChange={(e) =>
                setSocialLinks({ ...socialLinks, github: e.target.value })
              }
              className="input-field"
              placeholder="https://github.com/username"
            />
          </div>

          <div>
            <label className="label">LinkedIn</label>
            <input
              type="url"
              value={socialLinks.linkedin}
              onChange={(e) =>
                setSocialLinks({ ...socialLinks, linkedin: e.target.value })
              }
              className="input-field"
              placeholder="https://linkedin.com/in/username"
            />
          </div>

          <div>
            <label className="label">Twitter</label>
            <input
              type="url"
              value={socialLinks.twitter}
              onChange={(e) =>
                setSocialLinks({ ...socialLinks, twitter: e.target.value })
              }
              className="input-field"
              placeholder="https://twitter.com/username"
            />
          </div>

          <div>
            <label className="label">Website</label>
            <input
              type="url"
              value={socialLinks.website}
              onChange={(e) =>
                setSocialLinks({ ...socialLinks, website: e.target.value })
              }
              className="input-field"
              placeholder="https://yourwebsite.com"
            />
          </div>
        </div>
      </div>

      {/* Publish Settings */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="w-4 h-4"
          />
          <div>
            <p className="font-medium text-gray-900">Publish Portfolio</p>
            <p className="text-sm text-gray-600">
              Make your portfolio publicly accessible
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center space-x-2 btn btn-primary disabled:opacity-50"
        >
          <Save size={18} />
          <span>{loading ? 'Saving...' : 'Save Settings'}</span>
        </button>
      </div>
    </form>
  );
};

export default SettingsForm;
