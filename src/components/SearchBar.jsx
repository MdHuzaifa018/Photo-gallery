/*
PURPOSE:
  A controlled input component that receives:
    - searchQuery → the current search text (controlled from parent)
    - onSearchChange → the handler function to call when user types

  WHY controlled component?
  The search value lives in Gallery.jsx state (not inside SearchBar).
  This is called a "controlled component" — the parent owns the state,
  the child just displays it and reports changes via a callback prop.

  This makes SearchBar stateless and purely presentational.
*/

/*
  PROPS:
  ───────────────────────────────────────────────────
  searchQuery    (string)   → current value of the search input
  onSearchChange (function) → handler called when input value changes
                              This function is wrapped in useCallback in the parent.
  ───────────────────────────────────────────────────
*/


const SearchBar = ({ searchQuery, onSearchChange }) => {
  return (
    /* Outer wrapper: centers the search bar and constrains width */
    <div className="w-full max-w-2xl mx-auto mb-10 px-4">
      {/* Label for accessibility — screen readers can identify the input */}
      <label
        htmlFor="search-input"
        className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-widest"
      >
        Search by author name
      </label>

      {/* Search input wrapper — adds the icon and input side-by-side */}
      <div className="relative group">
        {/*
          Glow ring that appears on focus — purely decorative, visible via CSS sibling trick.
          We use a wrapper div that highlights the outer glow on focus-within.
        */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl opacity-0 group-focus-within:opacity-70 transition-opacity duration-300 blur-sm pointer-events-none" />

        {/* Inner input container with glass effect */}
        <div className="relative glass-card rounded-2xl overflow-hidden">
          {/* Search icon positioned absolutely inside the input */}
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
            {/* pointer-events-none → icon doesn't block clicks on the input */}
            <svg
              className="h-5 w-5 text-purple-400 transition-colors duration-200 group-focus-within:text-purple-300"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          {/*
            THE CONTROLLED INPUT
            ──────────────────────────────────────────────────────────────────
            id="search-input"    → matches the htmlFor on the label (accessibility)
            type="text"          → standard text input
            value={searchQuery}  → CONTROLLED: value is always in sync with parent state
            onChange={...}       → called on every keystroke; passes value up to parent
            placeholder          → hint text shown when the field is empty
            className            → Tailwind classes for glass theme, focus ring, padding
            ──────────────────────────────────────────────────────────────────
          */}
          <input
            id="search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="e.g. Alejandro Escamilla"
            className="
              w-full
              bg-transparent
              text-white
              placeholder-slate-500
              py-4 pl-12 pr-12
              text-sm
              focus:outline-none
              transition duration-200
              font-medium
            "
            aria-label="Search photos by author name"
          />

          {/* Clear button — shown only when there's text in the input */}
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-purple-300 transition-colors duration-200 z-10"
              aria-label="Clear search"
            >
              {/* × symbol */}
              <svg
                className="h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchBar