import React from 'react';

const StatsCard = ({ title, value, icon, gradient }) => {
  return (
    <div className={`card relative overflow-hidden group`}>
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${gradient}`}></div>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-dark-400 font-medium text-sm">{title}</p>
          <h3 className="text-3xl font-bold text-dark-50 mt-2 group-hover:scale-105 transition-transform origin-left">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl bg-dark-800 text-2xl ${gradient.split(' ')[0].replace('from-', 'text-')}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
