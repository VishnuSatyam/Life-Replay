
import React from 'react';
import { InsightCard } from '../types';
import { CATEGORY_ICONS } from '../constants';

interface InsightCardItemProps {
  insight: InsightCard;
}

const InsightCardItem: React.FC<InsightCardItemProps> = ({ insight }) => {
  const getImportanceStyles = () => {
    switch (insight.importance) {
      case 'high': return 'border-l-4 border-red-500';
      case 'medium': return 'border-l-4 border-amber-500';
      default: return 'border-l-4 border-blue-500';
    }
  };

  return (
    <div className={`p-6 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col gap-3 ${getImportanceStyles()}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{CATEGORY_ICONS[insight.category] || '✨'}</span>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">{insight.category}</span>
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
          insight.importance === 'high' ? 'bg-red-50 text-red-600' :
          insight.importance === 'medium' ? 'bg-amber-50 text-amber-600' :
          'bg-blue-50 text-blue-600'
        }`}>
          {insight.importance} priority
        </span>
      </div>
      <h4 className="text-lg font-bold text-gray-800 leading-tight">{insight.title}</h4>
      <p className="text-sm text-gray-600 leading-relaxed">{insight.description}</p>
      <div className="pt-2 flex justify-end">
         <button className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1">
           Explore Pattern
           <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
           </svg>
         </button>
      </div>
    </div>
  );
};

export default InsightCardItem;
