// PURPOSE:
//   Renders a single photo with:
//   - The photo image (lazy loaded for performance)
//   - The author's name
//   - A heart/favorite toggle button using FaHeart from react-icons

/* PROPS:
    photo       (object)  -> { id, author, download_url, width, height }
    isFavorited (boolean) -> true if this photo is in the favorites list
    onToggle    (function) -> called when user clicks the heart button
                            dispatches TOGGLE_FAVORITE action in parent
*/

import { useState } from "react";
import { FaHeart } from "react-icons/fa";

const PhotoCard = ({ photo, isFavorited, onToggle }) => {
  /*
    The Picsum API returns a download_url that is very large (original size).
    We build a smaller, fixed-size URL to load faster in the card.
    Format: https://picsum.photos/id/{id}/{width}/{height}
    We use 400x300 as a good thumbnail size.
  */
  const imageUrl = `https://picsum.photos/id/${photo.id}/400/300`;

  // State to track if the heart animation is currently playing
  const [animating, setAnimating] = useState(false);

  const handleToggle = () => {
    setAnimating(true);
    onToggle(photo.id);
    setTimeout(() => setAnimating(false), 350);
  };
  return (
    <div
      className="
      group
      glass-card
      rounded-2xl
      overflow-hidden
      transition-all
      duration-300
      hover:-translate-y-2
      hover:shadow-2xl
      hover:shadow-purple-900/40
      hover:border-purple-500/30
      cursor-pointer
    "
    >
      {/* ── Image Section ─────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden h-48">
        <img
          src={imageUrl}
          alt={`Photo by ${photo.author}`} // Descriptive alt text for accessibility
          className="
            w-full
            h-full
            object-cover
            transition-transform
            duration-700
            ease-out
            group-hover:scale-110
          "
          /*
            loading="lazy" → the browser only downloads the image when it's
            about to enter the viewport. This dramatically improves initial
            page load time when there are 30 images.
          */
          loading="lazy"
        />

        {/*
          Gradient overlay — fades from transparent (top) to deep navy (bottom).
          Appears on hover, ensuring the author text is always readable.
        */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/*
          Photo ID badge — top-left corner, visible on hover
          Subtle indicator showing the Picsum photo ID.
        */}
        <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="px-2 py-0.5 bg-black/50 backdrop-blur-sm text-slate-300 text-xs rounded-full border border-white/10">
            #{photo.id}
          </span>
        </div>
      </div>

      {/* ── Card Footer: Author + Favorite Button ─────────────────────────── */}
      <div className="p-4 flex items-center justify-between">
        {/* Author Info */}
        <div className="flex items-center gap-2.5 min-w-0">
          {/*
            min-w-0 on the flex child allows truncate to work correctly.
            Without it, the flex item won't shrink below its content width.
          */}
          {/*
            Avatar circle with gradient — shows the first letter of author's name.
            The gradient uses purple-to-indigo matching the design system.
          */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-900/50">
            {/* Show the first letter of the author's name as an avatar */}
            <span className="text-white text-xs font-bold">
              {photo.author.charAt(0).toUpperCase()}
            </span>
          </div>

          {/* Author name — truncated with ellipsis if too long */}
          <p
            className="text-slate-200 text-sm font-medium truncate leading-tight"
            title={photo.author}
          >
            {photo.author}
          </p>
        </div>

        {/*
          ── HEART / FAVORITE BUTTON ─────────────────────────────────────────
          onClick → calls handleToggle which dispatches TOGGLE_FAVORITE
          aria-label → screen readers announce what the button does
          aria-pressed → indicates toggle state to assistive technology

          Uses FaHeart from react-icons/fa for the heart icon.
          ─────────────────────────────────────────────────────────────────────
        */}
        <button
          onClick={handleToggle}
          aria-label={
            isFavorited ? "Remove from favorites" : "Add to favorites"
          }
          aria-pressed={isFavorited}
          className={`
            flex-shrink-0
            ml-2
            p-2.5
            rounded-full
            transition-all
            duration-200
            focus:outline-none
            focus:ring-2
            focus:ring-red-500
            focus:ring-offset-2
            focus:ring-offset-transparent
            ${
              isFavorited
                ? "text-red-500 bg-red-500/15 hover:bg-red-500/25 shadow-lg shadow-red-900/30"
                : "text-slate-500 bg-white/5 hover:bg-white/10 hover:text-red-400"
            }
          `}
        >
          {/*
            FaHeart from react-icons/fa
            When isFavorited=true  → solid filled red heart with glow
            When isFavorited=false → muted color, turns red on hover
            heart-pop class triggers the bounce animation on click
          */}
          <FaHeart
            className={`
              w-4 h-4
              transition-all
              duration-200
              ${animating ? "heart-pop" : ""}
              ${isFavorited ? "drop-shadow-[0_0_6px_rgba(239,68,68,0.8)]" : ""}
            `}
          />
        </button>
      </div>
    </div>
  );
};

export default PhotoCard;
