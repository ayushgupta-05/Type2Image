import React from "react";
import { ArrowLeft } from "lucide-react";

const FavoritesHeader = ({ count, onBack }) => {
  return (
    <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      
      {/* Title */}
      <h2 className="text-lg sm:text-2xl font-bold text-white">
        My Favorites{" "}
        <span className="text-gray-400 text-sm sm:text-base">
          ({count})
        </span>
      </h2>

      {/* Back Button */}
      <button
        onClick={onBack}
        className="
          inline-flex items-center gap-2
          text-sm
          text-gray-300
          hover:text-white
          transition
          px-3 py-2
          rounded-md
          bg-zinc-800/60
          w-fit
        "
      >
        <ArrowLeft size={16} />
        Back to Search
      </button>
    </div>
  );
};

export default FavoritesHeader;
