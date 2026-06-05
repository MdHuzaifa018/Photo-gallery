/*
  favoritesReducer.js
  ====================
  PURPOSE:
  Manages the "favorites" feature using the Reducer pattern.
  A reducer is a pure function: (currentState, action) => newState.
  It handles all state changes related to favorites in one place.

  WHY useReducer instead of useState?
  When state logic is complex (add, remove, toggle), useReducer keeps
  all the logic organized in one function rather than scattered useState setters.
  The assignment specifically requires this hook.

  ACTIONS:
  - TOGGLE_FAVORITE: If the photo is already favorited → remove it.
                     If not favorited → add it.
  - INIT_FAVORITES:  Load saved favorites from localStorage on first render.
*/

// ─── Initial State ───────────────────────────────────────────────────────────
// favorites is an array of photo IDs that the user has liked.
// Example: ["237", "1043", "522"]
export const initialState = {
  favorites: [], // Stores IDs (strings) of favorited photos
};

// ─── Reducer Function ─────────────────────────────────────────────────────────
// Parameters:
//   state  → the CURRENT state object (e.g., { favorites: ["237"] })
//   action → an object describing WHAT happened (e.g., { type: "TOGGLE_FAVORITE", payload: "237" })
//
// Returns: a NEW state object (never mutates the original state)
export function favoritesReducer(state, action) {
  switch (action.type) {
    // ── Case 1: User clicked the heart button on a photo ──
    case "TOGGLE_FAVORITE": {
      const photoId = action.payload; // The ID of the clicked photo

      // Check if this photo is already in favorites
      const isAlreadyFavorited = state.favorites.includes(photoId);

      // If already favorited -> remove it (filter it out)
      // If not favorited  -> add it (spread existing + new ID)
      const updatedFavorites = isAlreadyFavorited
        ? state.favorites.filter((id) => id !== photoId) // Remove
        : [...state.favorites, photoId]; // Add

      // Persist to localStorage so favorites survive page refresh
      // JSON.stringify converts the array to a string: '["237","1043"]'
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));

      // Return a NEW state object — never mutate the old one!
      return { ...state, favorites: updatedFavorites };
    }

    // ── Case 2: App just loaded → restore favorites from localStorage ──
    case "INIT_FAVORITES": {
      // action.payload is the array loaded from localStorage
      return { ...state, favorites: action.payload };
    }

    // ── Default: Return state unchanged for unrecognized actions ──
    default:
      return state;
  }
}
