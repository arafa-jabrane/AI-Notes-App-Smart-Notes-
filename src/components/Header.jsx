import React from 'react';

const Header = ({ onNewNote, darkMode, toggleDarkMode }) => {
  return (
    <header className="modern-card p-6 mb-8 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Smart Notes
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Your thoughts, organized beautifully
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onNewNote}
            className="btn btn-primary"
          >
            <span>+</span>
            New Note
          </button>
          <button
            className="dark-mode-toggle"
            onClick={toggleDarkMode}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          ></button>
        </div>
      </div>
    </header>
  );
};

export default Header;