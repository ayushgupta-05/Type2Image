import React from "react";
import { Camera, Search, Heart } from "lucide-react";

const Navbar = ({
  query,
  setQuery,
  onSearch,
  favorites,
  showFavorites,
  setShowFavorites,
}) => {
  return (
    <nav className="bg-black/50 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-3 sm:h-16 sm:py-0">

          {/* Logo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="text-violet-500" size={22} />
              <span className="text-lg sm:text-xl font-bold text-white">
                Type2Image
              </span>
            </div>

            {/* Mobile Favourite Button */}
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className="sm:hidden relative bg-linear-to-r from-violet-600 to-purple-600 text-white p-2 rounded-lg"
            >
              <Heart
                size={16}
                fill={showFavorites ? "currentColor" : "none"}
              />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>
          </div>

          {/* Search */}
          <div className="w-full sm:flex-1 sm:max-w-xl sm:mx-6">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                size={18}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSearch()}
                placeholder="Search images..."
                className="w-full bg-zinc-800/80 text-white px-10 py-2.5 rounded-lg border border-zinc-700/50 focus:outline-none focus:ring-2 focus:ring-violet-600"
              />
              <button
                onClick={onSearch}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-linear-to-r from-violet-600 to-purple-600 text-white px-3 py-1.5 rounded-md text-sm"
              >
                Go
              </button>
            </div>
          </div>

          {/* Desktop Favourite Button */}
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className="hidden sm:flex relative bg-linear-to-r from-violet-600 to-purple-600 text-white px-5 py-2 rounded-lg items-center gap-2"
          >
            <Heart
              size={16}
              fill={showFavorites ? "currentColor" : "none"}
            />
            Favourites
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
