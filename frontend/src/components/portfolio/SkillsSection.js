/**
 * Skills Section Component for Public Portfolio
 */

import React from 'react';
import { Code, Award } from 'lucide-react';

const SkillsSection = ({ skills = [] }) => {
  if (!skills || skills.length === 0) return null;

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || 'Other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {});

  const getLevelColor = (level) => {
    const levels = {
      Beginner: 'bg-blue-100 text-blue-700',
      Intermediate: 'bg-green-100 text-green-700',
      Advanced: 'bg-purple-100 text-purple-700',
      Expert: 'bg-orange-100 text-orange-700',
    };
    return levels[level] || 'bg-gray-100 text-gray-700';
  };

  const getLevelWidth = (level) => {
    const levels = {
      Beginner: '25%',
      Intermediate: '50%',
      Advanced: '75%',
      Expert: '100%',
    };
    return levels[level] || '50%';
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Code className="text-blue-600" size={32} />
            <h2 className="text-4xl font-bold text-gray-900">Skills & Expertise</h2>
          </div>
          <p className="text-gray-600 text-lg">Technologies and tools I work with</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div key={category} className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-500">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Award className="text-blue-600" size={20} />
                <span>{category}</span>
              </h3>
              <div className="space-y-4">
                {categorySkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-gray-800">{skill.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor(skill.level)}`}>
                        {skill.level}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: getLevelWidth(skill.level) }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
