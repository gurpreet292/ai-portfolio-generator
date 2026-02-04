/**
 * Personal Info Form Component
 */

import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import aiService from '../../services/aiService';
import { toast } from 'react-toastify';
import { Sparkles, Save } from 'lucide-react';

const PersonalInfoForm = ({ portfolio }) => {
  const { updatePortfolio } = usePortfolio();
  const [formData, setFormData] = useState({
    fullName: '',
    title: '',
    bio: '',
    email: '',
    phone: '',
    location: '',
    profileImage: '',
  });
  const [loading, setLoading] = useState(false);
  const [enhancing, setEnhancing] = useState(false);

  useEffect(() => {
    if (portfolio?.personalInfo) {
      setFormData(portfolio.personalInfo);
    }
  }, [portfolio]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEnhanceBio = async () => {
    if (!formData.bio) {
      toast.error('Please write a bio first');
      return;
    }

    setEnhancing(true);
    try {
      const response = await aiService.enhanceBio(formData.bio);
      setFormData({
        ...formData,
        aiEnhancedBio: response.data.enhanced,
      });
      toast.success('Bio enhanced successfully!');
    } catch (error) {
      toast.error('Failed to enhance bio');
    } finally {
      setEnhancing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updatePortfolio({ personalInfo: formData });
    } catch (error) {
      console.error('Update error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
        <p className="text-sm text-blue-800">
          <strong>Tip:</strong> Use the AI enhancement feature to improve your bio and make it more professional!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div>
          <label htmlFor="fullName" className="label">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="title" className="label">
            Professional Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., Full Stack Developer"
          />
        </div>

        <div>
          <label htmlFor="email" className="label">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="phone" className="label">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="location" className="label">
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            className="input-field"
            placeholder="City, Country"
          />
        </div>

        <div>
          <label htmlFor="profileImage" className="label">
            Profile Image URL
          </label>
          <input
            id="profileImage"
            name="profileImage"
            type="url"
            value={formData.profileImage}
            onChange={handleChange}
            className="input-field"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="bio" className="label">
            Professional Bio
          </label>
          <button
            type="button"
            onClick={handleEnhanceBio}
            disabled={enhancing || !formData.bio}
            className="flex items-center space-x-2 text-sm btn btn-secondary disabled:opacity-50"
          >
            <Sparkles size={16} />
            <span>{enhancing ? 'Enhancing...' : 'Enhance with AI'}</span>
          </button>
        </div>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          value={formData.bio}
          onChange={handleChange}
          className="input-field"
          placeholder="Write a brief bio about yourself..."
        />
      </div>

      {formData.aiEnhancedBio && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-medium text-blue-900 mb-2">
            AI Enhanced Bio:
          </p>
          <p className="text-gray-700">{formData.aiEnhancedBio}</p>
          <button
            type="button"
            onClick={() =>
              setFormData({ ...formData, bio: formData.aiEnhancedBio })
            }
            className="mt-2 text-sm text-blue-600 hover:text-blue-700"
          >
            Use this version
          </button>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center space-x-2 btn btn-primary disabled:opacity-50"
        >
          <Save size={18} />
          <span>{loading ? 'Saving...' : 'Save Changes'}</span>
        </button>
      </div>
    </form>
  );
};

export default PersonalInfoForm;
