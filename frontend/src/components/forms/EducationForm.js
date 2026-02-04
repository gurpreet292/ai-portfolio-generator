/**
 * Education Form Component
 */

import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Edit, Trash2, Save, GraduationCap } from 'lucide-react';

const EducationForm = ({ portfolio }) => {
  const { updatePortfolio } = usePortfolio();
  const [educationList, setEducationList] = useState(portfolio?.education || []);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    isCurrentlyStudying: false,
    description: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    let updatedEducation;
    if (editingId !== null) {
      updatedEducation = educationList.map((edu, idx) =>
        idx === editingId ? formData : edu
      );
      setEditingId(null);
    } else {
      updatedEducation = [...educationList, formData];
    }
    
    setEducationList(updatedEducation);
    setShowForm(false);
    resetForm();
  };

  const handleSaveAll = async () => {
    setLoading(true);
    try {
      await updatePortfolio({ education: educationList });
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      isCurrentlyStudying: false,
      description: '',
    });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (edu, index) => {
    setFormData(edu);
    setEditingId(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    setEducationList(educationList.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Education</h3>
          <p className="text-sm text-gray-600">Add your educational background</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 btn btn-primary"
        >
          <Plus size={18} />
          <span>Add Education</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-100 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Institution Name *</label>
              <input
                name="institution"
                type="text"
                required
                value={formData.institution}
                onChange={handleChange}
                className="input-field"
                placeholder="Harvard University, MIT, etc."
              />
            </div>

            <div>
              <label className="label">Degree *</label>
              <input
                name="degree"
                type="text"
                required
                value={formData.degree}
                onChange={handleChange}
                className="input-field"
                placeholder="Bachelor's, Master's, PhD, etc."
              />
            </div>

            <div>
              <label className="label">Field of Study</label>
              <input
                name="field"
                type="text"
                value={formData.field}
                onChange={handleChange}
                className="input-field"
                placeholder="Computer Science, Business, etc."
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
              <label className="label">End Date (or Expected)</label>
              <input
                name="endDate"
                type="date"
                value={formData.endDate}
                onChange={handleChange}
                disabled={formData.isCurrentlyStudying}
                className="input-field disabled:bg-gray-100"
              />
            </div>

            <div className="flex items-center space-x-2 pt-8">
              <input
                name="isCurrentlyStudying"
                type="checkbox"
                checked={formData.isCurrentlyStudying}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <label className="text-sm text-gray-700">Currently studying</label>
            </div>
          </div>

          <div>
            <label className="label">Description (Optional)</label>
            <textarea
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              className="input-field"
              placeholder="Notable achievements, GPA, honors, activities..."
            />
          </div>

          <div className="flex space-x-2">
            <button type="submit" className="btn btn-primary">
              {editingId !== null ? 'Update' : 'Add'} Education
            </button>
            <button type="button" onClick={resetForm} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Education List */}
      <div className="space-y-4">
        {educationList.length > 0 ? (
          educationList.map((edu, index) => (
            <div key={index} className="card border-l-4 border-purple-500">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <GraduationCap className="text-purple-600" size={20} />
                    <h4 className="font-semibold text-gray-900 text-lg">
                      {edu.degree}{edu.field && ` in ${edu.field}`}
                    </h4>
                  </div>
                  <p className="text-purple-600 font-medium">{edu.institution}</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {new Date(edu.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                    {edu.isCurrentlyStudying ? ' Present' : ` ${new Date(edu.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`}
                  </p>
                  {edu.description && (
                    <p className="text-gray-700 mt-3">{edu.description}</p>
                  )}
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handleEdit(edu, index)}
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
            <GraduationCap className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600 mb-4">No education added yet</p>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              Add Your First Education
            </button>
          </div>
        )}
      </div>

      {educationList.length > 0 && (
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

export default EducationForm;
