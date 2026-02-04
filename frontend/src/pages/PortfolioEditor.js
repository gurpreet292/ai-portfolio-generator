/**
 * Portfolio Editor Page
 * Main editor for creating and updating portfolio content
 */

import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import PersonalInfoForm from '../components/forms/PersonalInfoForm';
import SkillsForm from '../components/forms/SkillsForm';
import ProjectsForm from '../components/forms/ProjectsForm';
import ExperienceForm from '../components/forms/ExperienceForm';
import EducationForm from '../components/forms/EducationForm';
import SettingsForm from '../components/forms/SettingsForm';
import { User, Briefcase, Code, GraduationCap, Settings, Sparkles } from 'lucide-react';

const PortfolioEditor = () => {
  const { portfolio, loading } = usePortfolio();
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = [
    { name: 'Personal Info', icon: User, component: PersonalInfoForm },
    { name: 'Skills', icon: Sparkles, component: SkillsForm },
    { name: 'Projects', icon: Code, component: ProjectsForm },
    { name: 'Experience', icon: Briefcase, component: ExperienceForm },
    { name: 'Education', icon: GraduationCap, component: EducationForm },
    { name: 'Settings', icon: Settings, component: SettingsForm },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const ActiveComponent = tabs[selectedTab].component;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Portfolio Editor</h1>
          <p className="text-gray-600 mt-2">
            Build and customize your professional portfolio
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md">
          {/* Tab List */}
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedTab(index)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium text-sm whitespace-nowrap focus:outline-none transition ${
                    selectedTab === index
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            <ActiveComponent portfolio={portfolio} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioEditor;
