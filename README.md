# Smart Notes App

A modern, clean, and comfortable note-taking application built with React and Vite, featuring a beautiful card-based design and powerful features.

## Features

- ✨ **Modern Card Design**: Clean, elevated cards with subtle shadows and smooth animations
- 🌙 **Dark Mode**: Seamless light/dark theme switching
- 📌 **Pin Notes**: Keep important notes at the top with visual indicators
- 🔍 **Smart Search**: Search by title, content, or #tags with enhanced filtering
- 📝 **Rich Editor**: Create and edit notes with markdown support and live preview
- 🏷️ **Tag System**: Use #hashtags to organize and categorize notes
- 💾 **Auto Save**: Notes are automatically saved to localStorage
- 📊 **Word Count**: Track the length of your notes in real-time
- 📱 **Responsive**: Optimized for desktop and mobile devices
- 🎨 **Comfortable UI**: Carefully crafted typography, spacing, and interactions

## Tech Stack

- **React 18** with Hooks and modern patterns
- **Vite** for fast development and optimized builds
- **Tailwind CSS** inspired utility classes
- **Inter Font** for modern typography
- **localStorage** for data persistence

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

## Usage

### Creating Notes
- Click the "New Note" button in the header
- Enter a title and content
- Use markdown syntax for formatting:
  - `# Header` for headings
  - `**bold**` for bold text
  - `*italic*` for italic text
  - `[link](url)` for links
  - `- item` for lists
  - `` `code` `` for inline code
- Add #tags anywhere in the content to categorize notes

### Managing Notes
- **Edit**: Click on any note to open it in the editor
- **Pin**: Click the 📌 button to pin/unpin notes (pinned notes appear first)
- **Delete**: Click the 🗑️ button to delete a note
- **Search**: Use the search bar to filter notes by title, content, or tags

### Keyboard Shortcuts
- `Ctrl + Enter`: Save the current note
- `Esc`: Cancel editing and return to notes list

## Design Philosophy

This app embraces modern web design principles:
- **Clean Aesthetics**: Minimalist design with purposeful use of white space
- **Comfortable Reading**: Optimized typography and contrast ratios
- **Intuitive Interactions**: Smooth animations and clear visual feedback
- **Accessibility**: Proper color contrast and keyboard navigation
- **Performance**: Efficient React rendering and localStorage usage

## Browser Support

Works in all modern browsers that support:
- CSS Grid and Flexbox
- ES6+ JavaScript features
- localStorage API
- CSS Custom Properties

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # App header with branding and controls
│   ├── SearchBar.jsx       # Enhanced search with icon
│   ├── NotesList.jsx       # Organized notes display
│   ├── NoteCard.jsx        # Individual note with tags and actions
│   └── Editor.jsx          # Rich editor with preview mode
├── hooks/
│   └── useLocalStorage.js  # Custom persistence hook
├── styles/
│   └── global.css          # Modern design system and utilities
├── App.jsx                 # Main app with state management
└── main.jsx                # React application entry point
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).

This project is open source and available under the [MIT License](LICENSE).