import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="modern-card p-4 mb-6 fade-in">
      <div className="relative">
        <input
          type="text"
          placeholder="Search notes by title, content, or #tags..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input pl-10"
        />
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          🔍
        </div>
      </div>
    </div>
  );
};

export default SearchBar;