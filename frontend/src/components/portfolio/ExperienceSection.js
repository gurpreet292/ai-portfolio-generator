/**
 * Experience Section Component for Public Portfolio
 */

import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const ExperienceSection = ({ experience = [] }) => {
  if (!experience || experience.length === 0) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Briefcase className="text-green-600" size={32} />
            <h2 className="text-4xl font-bold text-gray-900">Work Experience</h2>
          </div>
          <p className="text-gray-600 text-lg">My professional journey</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-500 to-blue-500"></div>

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-white border-4 border-green-500 rounded-full z-10"></div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 hover:shadow-2xl transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                      {exp.isCurrentlyWorking && (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <p className="text-blue-600 font-semibold mb-1">{exp.company}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      {exp.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin size={14} />
                          <span>{exp.location}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>
                          {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                          {exp.isCurrentlyWorking ? ' Present' : ` ${new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4">
                      {exp.aiEnhancedDescription || exp.description}
                    </p>

                    {exp.achievements && exp.achievements.length > 0 && (
                      <div className="space-y-2">
                        <p className="font-semibold text-gray-900 text-sm">Key Achievements:</p>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="text-gray-600 text-sm flex items-start">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
