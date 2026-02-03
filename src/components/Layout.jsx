import React from 'react';

const Layout = ({ children, menuItems, activeIndex, onMenuClick }) => {
  return (
    <div className="flex h-screen bg-slate-900 overflow-hidden">
      {/* Sidebar - Already dark, no changes needed */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-950 text-slate-300 h-full border-r border-slate-800">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-white font-bold text-xl tracking-tight">CSS NC II</h1>
          <p className="text-xs text-slate-400 mt-1">Assessing Own Work</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          {menuItems.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => onMenuClick(idx)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-sm transition-colors text-left ${
                activeIndex === idx 
                  ? 'bg-brand-blue text-white border-r-4 border-brand-yellow' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              {item.title}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
          Grade 10 - TLE/ICT
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-slate-950 text-white p-4 flex justify-between items-center shadow-md z-10 border-b border-slate-800">
          <span className="font-bold text-brand-yellow">Lesson: Quality Standards</span>
          <span className="text-xs bg-brand-blue px-2 py-1 rounded text-white">Page {activeIndex + 1}</span>
        </header>

        {/* Scrollable Content - Changed to Dark */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar bg-slate-900">
          <div className="max-w-4xl mx-auto bg-slate-800 min-h-[500px] shadow-lg rounded-2xl border border-slate-700 p-6 md:p-10 relative">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;