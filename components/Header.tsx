
import React from 'react';
import { useTheme } from '../hooks/useTheme';
import { SunIcon, MoonIcon, HomeIcon } from './icons/Icons';
import { Tool } from '../types';
import { TOOL_NAMES } from '../constants';

interface HeaderProps {
    activeTool: Tool;
    onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTool, onGoHome }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex items-center justify-between p-4 border-b border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark h-16 flex-shrink-0">
      <div className="flex items-center gap-4">
        {activeTool !== Tool.VIEW_ALL && (
          <button
            onClick={onGoHome}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-text-muted-light dark:text-text-muted-dark"
            aria-label="Go to all tools"
          >
            <HomeIcon />
          </button>
        )}
        <h1 className="text-xl font-semibold text-text-light dark:text-text-dark">
          {TOOL_NAMES[activeTool]}
        </h1>
      </div>
      <button
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-text-muted-light dark:text-text-muted-dark"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
      </button>
    </header>
  );
};
