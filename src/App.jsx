import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import NotesList from './components/NotesList';
import Editor from './components/Editor';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
  const [notes, setNotes] = useLocalStorage('smart-notes', []);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : '';
  }, [darkMode]);

  const handleNewNote = () => {
    setActiveNoteId(null);
    setIsEditing(true);
  };

  const handleEditNote = (note) => {
    setActiveNoteId(note.id);
    setIsEditing(true);
  };

  const handleSaveNote = (note) => {
    if (note.id) {
      // Update existing note
      setNotes(notes.map(n => n.id === note.id ? note : n));
    } else {
      // Create new note
      const newNote = { ...note, id: Date.now().toString() };
      setNotes([...notes, newNote]);
    }
    setIsEditing(false);
    setActiveNoteId(note.id || null);
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
    if (activeNoteId === id) {
      setActiveNoteId(null);
      setIsEditing(false);
    }
  };

  const handlePinNote = (id) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, pinned: !note.pinned } : note
    ));
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const activeNote = notes.find(note => note.id === activeNoteId);

  return (
    <div className="app">
      <Header onNewNote={handleNewNote} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <div className="flex gap-6" style={{ height: 'calc(100vh - 220px)' }}>
        <div className="flex-1">
          <NotesList
            notes={notes}
            searchTerm={searchTerm}
            activeNoteId={activeNoteId}
            onEdit={handleEditNote}
            onDelete={handleDeleteNote}
            onPin={handlePinNote}
          />
        </div>

        {isEditing && (
          <div className="flex-1">
            <Editor
              note={activeNote}
              onSave={handleSaveNote}
              onCancel={handleCancelEdit}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;