import React from "react";

const LoadingSpinner = ({ text = "Loading..." }) => {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[70vh]"
      role="status"
      aria-live="polite"
    >
      <div className="w-8 h-8 sm:w-12 sm:h-12 border-2 sm:border-3 border-violet-500/30 border-t-violet-500 rounded-full animate-spin"></div>

      <p className="mt-3 text-gray-400 text-xs sm:text-sm tracking-wide">
        {text}
      </p>
    </div>
  );
};

export default LoadingSpinner;
