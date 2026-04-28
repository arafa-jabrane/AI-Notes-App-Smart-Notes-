import React from 'react';

const NoteCard = ({ note, onEdit, onDelete, onPin, isActive }) => {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPreview = (content) => {
    return content.length > 100 ? content.substring(0, 100) + '...' : content;
  };

  const extractTags = (content) => {
    const tagRegex = /#(\w+)/g;
    const tags = [];
    let match;
    while ((match = tagRegex.exec(content)) !== null) {
      tags.push(match[1]);
    }
    return [...new Set(tags)]; // Remove duplicates
  };

  const tags = extractTags(note.content);

  return (
    <div
      className={`modern-card p-6 mb-4 cursor-pointer transition-all duration-300 fade-in ${
        isActive ? 'ring-2 ring-blue-500 shadow-lg' : ''
      }`}
      onClick={() => onEdit(note)}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex-1 mr-4">
          {note.title || 'Untitled'}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); onPin(note.id); }}
            className={`p-2 rounded-lg transition-colors ${
              note.pinned
                ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200 dark:bg-yellow-900 dark:text-yellow-400'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400'
            }`}
            title={note.pinned ? 'Unpin note' : 'Pin note'}
          >
            📌
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(note.id); }}
            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900 dark:text-red-400 transition-colors"
            title="Delete note"
          >
            🗑️
          </button>
        </div>
      </div>

      <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
        {getPreview(note.content)}
      </p>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map(tag => (
            <span
              key={tag}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium dark:bg-blue-900 dark:text-blue-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
        <span>Created {formatDate(note.createdAt)}</span>
        {note.pinned && (
          <span className="text-yellow-600 dark:text-yellow-400 font-medium">
            📌 Pinned
          </span>
        )}
      </div>
    </div>
  );
};

export default NoteCard;