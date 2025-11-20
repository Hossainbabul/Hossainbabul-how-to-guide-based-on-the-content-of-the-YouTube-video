import React from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm no-print">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-brand-600 p-1.5 rounded-lg text-white">
            <GraduationCap size={24} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Tube<span className="text-brand-600">Tutor</span>
          </h1>
        </div>
        <div className="flex items-center space-x-1 text-xs font-medium text-brand-700 bg-brand-50 px-3 py-1 rounded-full border border-brand-100">
          <Sparkles size={14} />
          <span>Powered by Gemini 2.5</span>
        </div>
      </div>
    </header>
  );
};
