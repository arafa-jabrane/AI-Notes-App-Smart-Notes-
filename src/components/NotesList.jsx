import React from 'react';
import NoteCard from './NoteCard';

const NotesList = ({ notes, searchTerm, activeNoteId, onEdit, onDelete, onPin }) => {
  const filteredNotes = notes.filter(note => {
    if (!searchTerm) return true;

    const lowerSearch = searchTerm.toLowerCase();
    const titleMatch = note.title.toLowerCase().includes(lowerSearch);
    const contentMatch = note.content.toLowerCase().includes(lowerSearch);

    // Search in tags
    const tagRegex = /#(\w+)/g;
    const tags = [];
    let match;
    while ((match = tagRegex.exec(note.content)) !== null) {
      tags.push(match[1]);
    }
    const tagMatch = tags.some(tag => tag.toLowerCase().includes(lowerSearch));

    return titleMatch || contentMatch || tagMatch;
  });

  const pinnedNotes = filteredNotes.filter(note => note.pinned);
  const unpinnedNotes = filteredNotes.filter(note => !note.pinned);

  return (
    <div className="flex-1 overflow-y-auto pr-4">
      {filteredNotes.length === 0 ? (
        <div className="modern-card p-8 text-center fade-in">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No notes found
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {searchTerm ? 'Try adjusting your search terms or check for #tags.' : 'Create your first note to get started!'}
          </p>
        </div>
      ) : (
        <>
          {pinnedNotes.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-500">📌</span>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Pinned Notes
                </h2>
              </div>
              {pinnedNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onPin={onPin}
                  isActive={note.id === activeNoteId}
                />
              ))}
            </div>
          )}

          {unpinnedNotes.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-gray-500">📝</span>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  All Notes
                </h2>
              </div>
              {unpinnedNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onPin={onPin}
                  isActive={note.id === activeNoteId}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default NotesList;