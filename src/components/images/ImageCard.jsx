import React from "react";
import { Heart, Eye } from "lucide-react";

const ImageCard = ({ img, onToggleFavorite, isFavorite }) => {
  return (
    <div className="relative mb-4 break-inside-avoid cursor-pointer group">
      <div className="relative overflow-hidden rounded-xl bg-zinc-800">

        {/* Image */}
        <img
          src={img.webformatURL}
          alt={img.tags}
          loading="lazy"
          className="
            w-full h-auto
            transition-transform duration-700 ease-out
            group-hover:scale-110
          "
        />

        {/* Overlay */}
        <div
          className="
            absolute inset-0
            bg-linear-to-t from-black/90 via-black/30 to-transparent
            opacity-100 sm:opacity-0
            sm:group-hover:opacity-100
            transition-opacity duration-300
          "
        >
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
            <div className="flex items-center justify-between text-white">

              {/* User */}
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-linear-to-br from-violet-600 to-purple-600 flex items-center justify-center text-xs font-bold">
                  {img.user?.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs sm:text-sm font-medium truncate max-w-[120px]">
                  {img.user}
                </span>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-3 text-[11px] sm:text-xs">
                <span className="flex items-center gap-1">
                  <Heart size={12} className="text-red-400" />
                  {img.likes}
                </span>
                <span className="flex items-center gap-1">
                  <Eye size={12} className="text-blue-400" />
                  {img.views}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(img);
          }}
          className="
            absolute top-2 left-2
            bg-black/60 backdrop-blur
            p-2 rounded-lg
            text-white
            transition
            opacity-100 sm:opacity-0
            sm:group-hover:opacity-100
          "
        >
          <Heart
            size={16}
            fill={isFavorite ? "currentColor" : "none"}
            className={isFavorite ? "text-red-500" : "text-white"}
          />
        </button>
      </div>
    </div>
  );
};

export default ImageCard;
