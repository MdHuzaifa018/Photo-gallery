//  PURPOSE:
//   Orchestrates the entire photo gallery experience:
//   1. Uses the custom hook useFetchPhotos to get photos/loading/error.
//   2. Uses useReducer to manage favorites state.
//   3. Uses useEffect to restore favorites from localStorage on mount.
//   4. Uses useCallback to create a stable search handler.
//   5. Uses useMemo to compute the filtered photo list efficiently.
//   6. Renders SearchBar, loading/error states, and the photo grid.

import useFetchPhotos from "../hooks/useFetchPhotos";
import { FaHeart } from "react-icons/fa";
import { useState, useEffect, useReducer, useCallback, useMemo } from "react";
import SearchBar from "./SearchBar";
import PhotoCard from "./PhotoCard";
import { favoritesReducer, initialState } from "../reducers/favoritesReducer";


const Gallery = () => {
  // Get photos, loading status, and error from the custom hook
  const { photos, loading, error } = useFetchPhotos();

  // Search State: tracks the current search query

  const [searchQuery, setSearchQuery] = useState("");

  // Assignment requires: useReducer for favorites.
  // FAVORITES STATE — Managed by useReducer
  // The favorites state will be an array of photo IDs that the user has favorited.
  const [favState, dispatch] = useReducer(favoritesReducer, initialState);

  // RESTORE FAVORITES from localStorage on first render
  useEffect(() => {
    try {
      const saved = localStorage.getItem("favorites");
      if (saved) {
        // JSON.parse converts '["237","1043"]' back into ["237","1043"]
        const parsed = JSON.parse(saved);
        // Safety check: only dispatch if it's actually an array
        if (Array.isArray(parsed)) {
          dispatch({ type: "INIT_FAVORITES", payload: parsed });
        }
      }
    } catch {
      // If localStorage data is corrupted, silently ignore and start fresh
      localStorage.removeItem("favorites");
    }
  }, []);

  const handleSearchChange = useCallback((value) => {
    // value is the new text typed by the user (passed from SearchBar's onChange)
    setSearchQuery(value);
  }, []); // No dependencies — this function never needs to change

  //   FILTERED PHOTOS — Computed with useMemo
  const filteredPhotos = useMemo(() => {
    if (!searchQuery.trim()) return photos;

    const query = searchQuery.toLowerCase().trim();
    return photos.filter((photo) => photo.author.toLowerCase().includes(query));
  }, [searchQuery, photos]); // Recompute filteredPhotos only when searchQuery or photos change

  //   TOGGLE FAVORITE HANDLER
  // This function is passed as onToggle prop to each PhotoCard.
  const handleToggleFavorite = useCallback((photoId) => {
    dispatch({ type: "TOGGLE_FAVORITE", payload: photoId });
  }, []); // dispatch is stable, so deps array is empty

  return (
    <section className="min-h-screen py-12 px-4 relative overflow-hidden">
      <div
        className="orb absolute -top-40 -left-40 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
          animationDelay: "0s",
        }}
      />
      <div
        className="orb absolute top-1/2 -right-40 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)",
          animationDelay: "3s",
        }}
      />
      <div
        className="orb absolute bottom-20 left-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          animationDelay: "1.5s",
        }}
      />

      {/* ── Page Header ─────────────────────────────────────────────────────── */}
      <div className="text-center mb-12 relative z-10">
        {/* Eyebrow label — small accent badge above the title */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-widest mb-5">
          <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
          Picsum Photos · Live API
        </div>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 leading-tight tracking-tight">
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #818cf8 100%)",
            }}
          >
            Photo Gallery
          </span>
        </h1>

        {/* Sub-heading */}
        <p className="text-slate-400 text-base max-w-md mx-auto leading-relaxed">
          Browse and favorite beautiful photos from around the world
        </p>

        {/* Favorites count badge */}
        {favState.favorites.length > 0 && (
          <div className="inline-flex items-center gap-2 mt-5 px-4 py-1.5 bg-red-500/10 border border-red-500/25 rounded-full">
            <FaHeart className="text-red-400 w-3.5 h-3.5 drop-shadow-[0_0_4px_rgba(239,68,68,0.7)]" />
            <span className="text-red-300 text-sm font-semibold">
              {favState.favorites.length} favorite
              {favState.favorites.length !== 1 ? "s" : ""}
            </span>
          </div>
        )}
      </div>

      {/* ── Search Bar ──────────────────────────────────────────────────────── */}
      {/*
        SearchBar receives:
          searchQuery   → current text (controlled value)
          onSearchChange → the useCallback-wrapped handler
      */}
      <div className="relative z-10">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
        />
      </div>

      {/* ── Loading State ───────────────────────────────────────────────────── */}
      {/*
        Show skeleton cards while loading=true.
        8 shimmer skeleton cards give better UX than a plain spinner.
      */}
      {loading && (
        <div
          role="status"
          aria-label="Loading photos"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto relative z-10"
        >
          {/* Generate 8 skeleton cards */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="glass-card rounded-2xl overflow-hidden">
              {/* Skeleton image placeholder with shimmer */}
              <div className="h-48 skeleton-shimmer bg-white/5" />
              {/* Skeleton text placeholders */}
              <div className="p-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-white/5 skeleton-shimmer rounded-full flex-shrink-0" />
                <div className="flex-1 h-3 bg-white/5 skeleton-shimmer rounded-full" />
                <div className="w-8 h-8 bg-white/5 skeleton-shimmer rounded-full flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Error State ─────────────────────────────────────────────────────── */}
      {/*
        Show an error message if the fetch failed.
        !loading ensures we only show error after loading is complete.
      */}
      {!loading && error && (
        <div
          role="alert"
          className="flex flex-col items-center justify-center py-24 text-center relative z-10"
        >
          {/* Error icon card */}
          <div className="glass-card rounded-3xl p-10 max-w-sm w-full mx-auto">
            {/* Animated warning icon */}
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-red-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-white mb-2">
              Something went wrong
            </h2>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              {error}
            </p>

            {/* Reload the page to retry the fetch */}
            <button
              onClick={() => window.location.reload()}
              className="
                w-full
                py-2.5
                rounded-xl
                font-semibold
                text-white
                text-sm
                transition-all
                duration-200
                hover:opacity-90
                hover:-translate-y-0.5
                focus:outline-none
                focus:ring-2
                focus:ring-purple-500
              "
              style={{
                background: "linear-gradient(135deg, #7C3AED, #4F46E5)",
              }}
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* ── Photo Grid ──────────────────────────────────────────────────────── */}
      {/*
        Only render the grid when NOT loading and no error.
        The responsive grid uses Tailwind breakpoints:
          grid-cols-1           → 1 column  (mobile, < 640px)
          sm:grid-cols-2        → 2 columns (tablet, ≥ 640px)
          lg:grid-cols-4        → 4 columns (desktop, ≥ 1024px)

        Assignment requires: 1 / 2 / 4 column responsive grid.
      */}
      {!loading && !error && (
        <div className="relative z-10">
          {/* Results count */}
          {searchQuery && (
            <p className="text-center text-slate-500 text-sm mb-6">
              {filteredPhotos.length === 0
                ? `No photos found for "${searchQuery}"`
                : `Showing ${filteredPhotos.length} result${filteredPhotos.length !== 1 ? "s" : ""} for "${searchQuery}"`}
            </p>
          )}

          {/* Empty search results state */}
          {filteredPhotos.length === 0 && searchQuery && (
            <div className="flex flex-col items-center py-24 text-center">
              <div className="glass-card rounded-3xl p-10 max-w-sm w-full mx-auto">
                {/* Search icon */}
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-white mb-2">
                  No results found
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  No photos match &ldquo;{searchQuery}&rdquo;. Try a different
                  author name.
                </p>
              </div>
            </div>
          )}

          {/* THE PHOTO GRID */}
          {filteredPhotos.length > 0 && (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
              aria-label="Photo gallery grid"
            >
              {/*
                Map over the filtered photos array.
                Each photo becomes a PhotoCard component.

                KEY: photo.id is unique per photo — React uses key to
                efficiently update only changed cards when state changes.

                PROPS PASSED TO PhotoCard:
                  photo       → the full photo object
                  isFavorited → true/false based on whether ID is in favorites array
                  onToggle    → the useCallback-wrapped dispatch wrapper
              */}
              {filteredPhotos.map((photo) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  isFavorited={favState.favorites.includes(photo.id)}
                  onToggle={handleToggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      {!loading && !error && (
        <footer className="text-center mt-16 pb-6 relative z-10">
          <p className="text-slate-600 text-xs text-white">
            Photos sourced from{" "}
            <a
              href="https://picsum.photos"
              target="_blank"
              rel="noreferrer"
              className="text-purple-500 hover:text-purple-300 transition-colors"
            >
              picsum.photos
            </a>
          </p>
        </footer>
      )}
    </section>
  );
};

export default Gallery;
