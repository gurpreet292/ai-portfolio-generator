/**
 * Experience Form Component
 */

import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import aiService from '../../services/aiService';
import { toast } from 'react-toastify';
import { Plus, Edit, Trash2, Sparkles, Save, Briefcase } from 'lucide-react';

const ExperienceForm = ({ portfolio }) => {
  const { updatePortfolio } = usePortfolio();
  const [experiences, setExperiences] = useState(portfolio?.experience || []);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    location: '',
    startDate: '',
    endDate: '',
    isCurrentlyWorking: false,
    description: '',
    achievements: [],
  });
  const [achievementInput, setAchievementInput] = useState('');
  const [enhancing, setEnhancing] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleAddAchievement = () => {
    if (achievementInput.trim()) {
      setFormData({
        ...formData,
        achievements: [...formData.achievements, achievementInput.trim()],
      });
      setAchievementInput('');
    }
  };

  const handleRemoveAchievement = (index) => {
    setFormData({
      ...formData,
      achievements: formData.achievements.filter((_, i) => i !== index),
    });
  };

  const handleEnhance = async () => {
    if (!formData.description) {
      toast.error('Please write a description first');
      return;
    }

    setEnhancing(true);
    try {
      const response = await aiService.enhanceExperienceDescription(
        formData.description,
        formData.position,
        formData.company
      );
      setFormData({
        ...formData,
        aiEnhancedDescription: response.data.enhanced,
      });
      toast.success('Description enhanced!');
    } catch (error) {
      toast.error('Failed to enhance description');
    } finally {
      setEnhancing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    let updatedExperiences;
    if (editingId !== null) {
      updatedExperiences = experiences.map((exp, idx) =>
        idx === editingId ? formData : exp
      );
      setEditingId(null);
    } else {
      updatedExperiences = [...experiences, formData];
    }
    
    setExperiences(updatedExperiences);
    setShowForm(false);
    resetForm();
  };

  const handleSaveAll = async () => {
    setLoading(true);
    try {
      await updatePortfolio({ experience: experiences });
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrentlyWorking: false,
      description: '',
      achievements: [],
    });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (exp, index) => {
    setFormData(exp);
    setEditingId(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Work Experience</h3>
          <p className="text-sm text-gray-600">Add your professional experience</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 btn btn-primary"
        >
          <Plus size={18} />
          <span>Add Experience</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border-2 border-green-100 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Company Name *</label>
              <input
                name="company"
                type="text"
                required
                value={formData.company}
                onChange={handleChange}
                className="input-field"
                placeholder="Google, Microsoft, etc."
              />
            </div>

            <div>
              <label className="label">Position/Title *</label>
              <input
                name="position"
                type="text"
                required
                value={formData.position}
                onChange={handleChange}
                className="input-field"
                placeholder="Senior Developer, Designer, etc."
              />
            </div>

            <div>
              <label className="label">Location</label>
              <input
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                className="input-field"
                placeholder="San Francisco, CA"
              />
            </div>

            <div>
              <label className="label">Start Date *</label>
              <input
                name="startDate"
                type="date"
                required
                value={formData.startDate}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div>
              <label className="label">End Date</label>
              <input
                name="endDate"
                type="date"
                value={formData.endDate}
                onChange={handleChange}
                disabled={formData.isCurrentlyWorking}
                className="input-field disabled:bg-gray-100"
              />
            </div>

            <div className="flex items-center space-x-2 pt-8">
              <input
                name="isCurrentlyWorking"
                type="checkbox"
                checked={formData.isCurrentlyWorking}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <label className="text-sm text-gray-700">Currently working here</label>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label">Description *</label>
              <button
                type="button"
                onClick={handleEnhance}
                disabled={enhancing}
                className="flex items-center space-x-2 text-sm btn btn-secondary"
              >
                <Sparkles size={16} />
                <span>{enhancing ? 'Enhancing...' : 'Enhance with AI'}</span>
              </button>
            </div>
            <textarea
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleChange}
              className="input-field"
              placeholder="Describe your role, responsibilities, and impact..."
            />
          </div>

          {formData.aiEnhancedDescription && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-blue-900 mb-2">AI Enhanced:</p>
              <p className="text-gray-700">{formData.aiEnhancedDescription}</p>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    description: formData.aiEnhancedDescription,
                  })
                }
                className="mt-2 text-sm text-blue-600"
              >
                Use this version
              </button>
            </div>
          )}

          <div>
            <label className="label">Key Achievements</label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={achievementInput}
                onChange={(e) => setAchievementInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddAchievement())}
                className="input-field"
                placeholder="Add an achievement..."
              />
              <button
                type="button"
                onClick={handleAddAchievement}
                className="btn btn-secondary"
              >
                Add
              </button>
            </div>
            <div className="mt-2 space-y-2">
              {formData.achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-white p-2 rounded border"
                >
                  <span className="text-sm">• {achievement}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveAchievement(index)}
                    className="text-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-2">
            <button type="submit" className="btn btn-primary">
              {editingId !== null ? 'Update' : 'Add'} Experience
            </button>
            <button type="button" onClick={resetForm} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Experience List */}
      <div className="space-y-4">
        {experiences.length > 0 ? (
          experiences.map((exp, index) => (
            <div key={index} className="card border-l-4 border-green-500">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Briefcase className="text-green-600" size={20} />
                    <h4 className="font-semibold text-gray-900 text-lg">{exp.position}</h4>
                  </div>
                  <p className="text-blue-600 font-medium">{exp.company}</p>
                  {exp.location && <p className="text-gray-600 text-sm">📍 {exp.location}</p>}
                  <p className="text-gray-500 text-sm mt-1">
                    {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                    {exp.isCurrentlyWorking ? ' Present' : ` ${new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`}
                  </p>
                  <p className="text-gray-700 mt-3">{exp.aiEnhancedDescription || exp.description}</p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="mt-3 space-y-1">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="text-sm text-gray-600">• {achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handleEdit(exp, index)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Briefcase className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600 mb-4">No work experience added yet</p>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              Add Your First Experience
            </button>
          </div>
        )}
      </div>

      {experiences.length > 0 && (
        <div className="flex justify-end pt-4 border-t">
          <button
            onClick={handleSaveAll}
            disabled={loading}
            className="flex items-center space-x-2 btn btn-primary disabled:opacity-50"
          >
            <Save size={18} />
            <span>{loading ? 'Saving...' : 'Save All Changes'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;
