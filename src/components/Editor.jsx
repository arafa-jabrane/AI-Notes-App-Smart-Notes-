import React, { useState, useEffect } from 'react';

const Editor = ({ note, onSave, onCancel }) => {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [wordCount, setWordCount] = useState(0);
  const [isPreview, setIsPreview] = useState(false);

  useEffect(() => {
    const words = content.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
  }, [content]);

  const handleSave = () => {
    if (!title.trim() && !content.trim()) return;

    const updatedNote = {
      ...note,
      title: title.trim(),
      content: content.trim(),
      createdAt: note?.createdAt || Date.now(),
    };

    onSave(updatedNote);
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  const renderMarkdown = (text) => {
    // Basic markdown rendering
    return text
      .split('\n')
      .map(line => {
        // Headers
        if (line.startsWith('### ')) {
          return `<h3>${line.substring(4)}</h3>`;
        } else if (line.startsWith('## ')) {
          return `<h2>${line.substring(3)}</h2>`;
        } else if (line.startsWith('# ')) {
          return `<h1>${line.substring(2)}</h1>`;
        }
        // Bold
        else if (line.includes('**')) {
          return line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        }
        // Italic
        else if (line.includes('*')) {
          return line.replace(/\*(.*?)\*/g, '<em>$1</em>');
        }
        // Links
        else if (line.includes('[') && line.includes('](')) {
          return line.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
        }
        // Lists
        else if (line.startsWith('- ')) {
          return `<li>${line.substring(2)}</li>`;
        }
        // Code
        else if (line.includes('`')) {
          return line.replace(/`([^`]+)`/g, '<code>$1</code>');
        }
        // Empty lines
        else if (line.trim() === '') {
          return '<br>';
        }
        // Regular paragraphs
        else {
          return `<p>${line}</p>`;
        }
      })
      .join('');
  };

  return (
    <div className="modern-card p-6 h-full flex flex-col">
      <div className="mb-6">
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          className="input text-xl font-semibold mb-3"
        />
        <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <span>Word count: {wordCount}</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPreview(!isPreview)}
              className={`btn ${isPreview ? 'btn-primary' : 'btn-secondary'}`}
            >
              {isPreview ? '✏️ Edit' : '👁️ Preview'}
            </button>
            <span>Ctrl+Enter to save • Esc to cancel</span>
          </div>
        </div>
      </div>

      {isPreview ? (
        <div
          className="flex-1 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg overflow-y-auto prose prose-gray dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
        />
      ) : (
        <textarea
          placeholder="Start writing your note... Use #tags, **bold**, *italic*, etc."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 input resize-none"
          style={{ minHeight: '300px' }}
        />
      )}

      <div className="flex gap-3 mt-6">
        <button
          onClick={handleSave}
          disabled={!title.trim() && !content.trim()}
          className="btn btn-primary flex-1"
        >
          Save Note
        </button>
        <button
          onClick={onCancel}
          className="btn btn-secondary"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default Editor;