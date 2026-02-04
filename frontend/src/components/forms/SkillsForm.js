/**
 * Skills Form Component
 */

import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Trash2, Save } from 'lucide-react';

const SkillsForm = ({ portfolio }) => {
  const { updatePortfolio } = usePortfolio();
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({
    name: '',
    level: 'Intermediate',
    category: 'Technical',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (portfolio?.skills) {
      setSkills(portfolio.skills);
    }
  }, [portfolio]);

  const handleAddSkill = () => {
    if (newSkill.name.trim()) {
      setSkills([...skills, { ...newSkill }]);
      setNewSkill({ name: '', level: 'Intermediate', category: 'Technical' });
    }
  };

  const handleRemoveSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updatePortfolio({ skills });
    } catch (error) {
      console.error('Update error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Add New Skill */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 md:p-6 rounded-xl border-2 border-blue-100">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
          Add New Skill
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <div className="md:col-span-2">
            <input
              type="text"
              placeholder="Skill name (e.g., React, Python)"
              value={newSkill.name}
              onChange={(e) =>
                setNewSkill({ ...newSkill, name: e.target.value })
              }
              className="input-field"
            />
          </div>
          <select
            value={newSkill.level}
            onChange={(e) =>
              setNewSkill({ ...newSkill, level: e.target.value })
            }
            className="input-field"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
            <option>Expert</option>
          </select>
          <select
            value={newSkill.category}
            onChange={(e) =>
              setNewSkill({ ...newSkill, category: e.target.value })
            }
            className="input-field"
          >
            <option>Technical</option>
            <option>Design</option>
            <option>Soft Skills</option>
            <option>Languages</option>
            <option>Other</option>
          </select>
        </div>
        <button
          type="button"
          onClick={handleAddSkill}
          disabled={!newSkill.name.trim()}
          className="mt-4 flex items-center space-x-2 btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus size={18} />
          <span>Add Skill</span>
        </button>
      </div>

      {/* Skills List */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4 text-lg">Your Skills ({skills.length})</h3>
        {skills.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-white border-2 border-gray-100 rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div>
                  <p className="font-medium text-gray-900">{skill.name}</p>
                  <p className="text-sm text-gray-600">
                    {skill.level} • {skill.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">
            No skills added yet. Add your first skill above!
          </p>
        )}
      </div>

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

export default SkillsForm;
