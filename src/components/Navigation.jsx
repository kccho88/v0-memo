import React from 'react';
import { Calendar, Target, BookOpen, FileText, Search, Info } from 'lucide-react';

const Navigation = ({ currentView, onViewChange, onSearchClick }) => {
  const navItems = [
    { id: 'yearly', label: 'YEARLY', icon: Calendar },
    { id: 'guide', label: 'GUIDE', icon: Info },
    { id: 'vision', label: 'VISION', icon: Target },
    { id: 'daily', label: 'DAILY', icon: Calendar },
    { id: 'weekly', label: 'WEEKLY', icon: Calendar },
    { id: 'monthly', label: 'MONTHLY', icon: Calendar },
    { id: 'note', label: 'NOTE', icon: FileText },
    { id: 'info', label: 'INFO', icon: Info },
  ];

  return (
    <div className="w-full border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between px-4 md:px-8 py-3">
        <div className="flex items-center gap-4 md:gap-8 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`
                  flex items-center gap-2 px-2 md:px-4 py-2 text-sm md:text-base font-medium
                  transition-colors duration-200 whitespace-nowrap
                  ${isActive 
                    ? 'text-red-600 border-b-2 border-red-600' 
                    : 'text-gray-600 hover:text-gray-900'
                  }
                `}
              >
                <Icon size={16} className="hidden md:block" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
        <button
          onClick={onSearchClick}
          className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="검색"
        >
          <Search size={20} />
        </button>
      </div>
    </div>
  );
};

export default Navigation;

