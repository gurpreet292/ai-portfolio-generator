/**
 * Education Section Component for Public Portfolio
 */

import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const EducationSection = ({ education = [] }) => {
  if (!education || education.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 mb-4">
            <GraduationCap className="text-purple-600" size={32} />
            <h2 className="text-4xl font-bold text-gray-900">Education</h2>
          </div>
          <p className="text-gray-600 text-lg">Academic background</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-lg p-6 border-l-4 border-purple-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <GraduationCap className="text-purple-600" size={24} />
                  {edu.isCurrentlyStudying && (
                    <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full font-medium">
                      In Progress
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {edu.degree}
                {edu.field && ` in ${edu.field}`}
              </h3>

              <p className="text-purple-600 font-semibold mb-2">{edu.institution}</p>

              <div className="flex items-center space-x-1 text-sm text-gray-600 mb-3">
                <Calendar size={14} />
                <span>
                  {new Date(edu.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                  {edu.isCurrentlyStudying ? ' Present' : ` ${new Date(edu.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`}
                </span>
              </div>

              {edu.description && (
                <p className="text-gray-700 text-sm">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
