/**
 * Animated Stats Card Component
 */

import React, { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';

const StatsCard = ({ title, value, icon: Icon, color = 'blue', delay = 0 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    pink: 'from-pink-500 to-pink-600',
  };

  return (
    <div 
      className="card bg-gradient-to-br from-white to-gray-50 hover-lift animate-scale-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg bg-gradient-to-r ${colorClasses[color]} text-white`}>
          <Icon size={24} />
        </div>
        <TrendingUp className="text-green-500" size={20} />
      </div>
      
      <h3 className="text-3xl font-bold text-gray-900 mb-1">
        {count.toLocaleString()}
      </h3>
      <p className="text-sm text-gray-600">{title}</p>
    </div>
  );
};

export default StatsCard;
