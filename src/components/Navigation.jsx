import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Navigation = ({ activeIndex, total, onNext, onPrev }) => {
  return (
    <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-700">
      <button
        onClick={onPrev}
        disabled={activeIndex === 0}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          activeIndex === 0 
            ? 'text-slate-600 bg-slate-800/50 cursor-not-allowed' 
            : 'text-blue-300 bg-slate-800 border border-slate-600 hover:bg-slate-700'
        }`}
      >
        <ChevronLeft size={20} />
        Previous
      </button>

      <span className="text-sm font-semibold text-slate-400">
        Page {activeIndex + 1} of {total}
      </span>

      <button
        onClick={onNext}
        disabled={activeIndex === total - 1}
        className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold shadow-sm transition-transform active:scale-95 ${
          activeIndex === total - 1
            ? 'text-slate-600 bg-slate-800/50 cursor-not-allowed'
            : 'text-slate-900 bg-brand-yellow hover:bg-yellow-300'
        }`}
      >
        Next
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Navigation;