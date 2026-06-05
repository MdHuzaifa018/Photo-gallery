# Photo Gallery — React + Vite + Tailwind CSS

> A production-quality photo gallery built as a Frontend React internship assignment.

## Project Overview

This application fetches 30 beautiful photos from the [Lorem Picsum API](https://picsum.photos), displays them in a responsive grid, and allows users to search by author name and save favorites. Favorites persist across page refreshes using `localStorage`.

## Features

- 📷 **Photo Grid** — 30 photos displayed in a responsive 1 / 2 / 4 column grid
- 🔍 **Real-time Search** — Filters photos by author name without any additional API calls
- ❤️ **Favorites** — Toggle favorite status on any photo; managed with `useReducer`
- 💾 **Persistence** — Favorites saved to `localStorage` and restored on reload
- ⏳ **Loading State** — Skeleton card animation while photos are fetching
- ⚠️ **Error State** — Friendly error UI with a retry button if the API fails
- ♿ **Accessible** — Semantic HTML, ARIA labels, keyboard navigable

## Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| React | 18+ | UI component library |
| Vite | 5+ | Build tool & dev server |
| Tailwind CSS | 4 | Utility-first styling |
| Fetch API | Native | HTTP data fetching |
| localStorage | Native | Persisting favorites |

## Folder Structure

```
photo-gallery/
├── public/
├── src/
│   ├── components/
│   │   ├── Gallery.jsx        ← Main gallery orchestrator
│   │   ├── PhotoCard.jsx      ← Individual photo card
│   │   └── SearchBar.jsx      ← Controlled search input
│   ├── hooks/
│   │   └── useFetchPhotos.js  ← Custom hook: photos, loading, error
│   ├── reducers/
│   │   └── favoritesReducer.js ← useReducer logic for favorites
│   ├── App.jsx                ← Root component
│   ├── main.jsx               ← React entry point
│   └── index.css              ← Tailwind directives + globals
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/photo-gallery.git
cd photo-gallery

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173/
```

## Running Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

## Building for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repository to [vercel.com](https://vercel.com) for automatic deployments.

### GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

npm run deploy
```

## Screenshots

| Loading State | Gallery View | Search Results |
|---|---|---|
| Skeleton cards animate | 4-column grid on desktop | Real-time author filter |

## React Concepts Used

- `useState` — Search query state
- `useEffect` — Fetch on mount, restore localStorage
- `useReducer` — Favorites state management
- `useCallback` — Stable search handler
- `useMemo` — Filtered photo list
- Custom Hook — `useFetchPhotos`
- Props — Data & handlers passed down to children
- Controlled Components — SearchBar input

## License

MIT
