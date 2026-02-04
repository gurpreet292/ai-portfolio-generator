/**
 * Projects Form Component
 */

import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import aiService from '../../services/aiService';
import { toast } from 'react-toastify';
import { Plus, Edit, Trash2, Sparkles } from 'lucide-react';

const ProjectsForm = ({ portfolio }) => {
  const { addProject, updateProject, deleteProject } = usePortfolio();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: [],
    liveUrl: '',
    githubUrl: '',
    imageUrl: '',
    isFeatured: false,
  });
  const [techInput, setTechInput] = useState('');
  const [enhancing, setEnhancing] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleAddTech = () => {
    if (techInput.trim()) {
      setFormData({
        ...formData,
        technologies: [...formData.technologies, techInput.trim()],
      });
      setTechInput('');
    }
  };

  const handleRemoveTech = (index) => {
    setFormData({
      ...formData,
      technologies: formData.technologies.filter((_, i) => i !== index),
    });
  };

  const handleEnhance = async () => {
    if (!formData.description) {
      toast.error('Please write a description first');
      return;
    }

    setEnhancing(true);
    try {
      const response = await aiService.enhanceProjectDescription(
        formData.description,
        formData.technologies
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
    try {
      if (editingId) {
        await updateProject(editingId, formData);
        setEditingId(null);
      } else {
        await addProject(formData);
      }
      resetForm();
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      technologies: [],
      liveUrl: '',
      githubUrl: '',
      imageUrl: '',
      isFeatured: false,
    });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (project) => {
    setFormData(project);
    setEditingId(project._id);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900">Projects</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 btn btn-primary"
        >
          <Plus size={18} />
          <span>Add Project</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg space-y-4">
          <div>
            <label className="label">Project Title *</label>
            <input
              name="title"
              type="text"
              required
              value={formData.title}
              onChange={handleChange}
              className="input-field"
            />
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
            <label className="label">Technologies</label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTech())}
                className="input-field"
                placeholder="Add technology..."
              />
              <button
                type="button"
                onClick={handleAddTech}
                className="btn btn-secondary"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center space-x-2"
                >
                  <span>{tech}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTech(index)}
                    className="text-blue-900"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Live URL</label>
              <input
                name="liveUrl"
                type="url"
                value={formData.liveUrl}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="label">GitHub URL</label>
              <input
                name="githubUrl"
                type="url"
                value={formData.githubUrl}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              name="isFeatured"
              type="checkbox"
              checked={formData.isFeatured}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <label className="text-sm text-gray-700">Featured Project</label>
          </div>

          <div className="flex space-x-2">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update' : 'Add'} Project
            </button>
            <button type="button" onClick={resetForm} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      <div className="space-y-4">
        {portfolio?.projects?.map((project) => (
          <div key={project._id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{project.title}</h4>
                <p className="text-gray-600 mt-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies?.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex space-x-2 ml-4">
                <button
                  onClick={() => handleEdit(project)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => deleteProject(project._id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsForm;
