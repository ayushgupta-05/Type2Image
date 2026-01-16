import React from "react";

const Categories = ({ handleCategoryClick }) => {
  const categories = [
    "Trending",
    "Nature",
    "Technology",
    "People",
    "Animals",
    "Architecture",
    "Travel",
    "Food",
    "Indian",
    "Russian",
  ];

  return (
    <div className="bg-black/30 backdrop-blur border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div
          className="
            flex gap-2
            overflow-x-auto
            scroll-smooth
            whitespace-nowrap
            scrollbar-hide
          "
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className="
                px-4 py-2
                rounded-full
                bg-zinc-800/70
                text-gray-300
                text-sm
                transition
                active:scale-95
                hover:bg-violet-600 hover:text-white
                focus:outline-none
              "
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
