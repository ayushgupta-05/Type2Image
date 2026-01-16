import React, { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Categories from "./components/layout/Categories";
import ImageGrid from "./components/images/ImageGrid";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import FavoritesHeader from "./components/ui/FavoritesHeader";

import { useFavorites } from "./hooks/useFavorites";
import { useInfiniteScroll } from "./hooks/useInfiniteScroll";
import { useImageFetch } from "./hooks/useImageFetch";

const App = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [showFavorites, setShowFavorites] = useState(false);

  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const {
    images,
    loading,
    loadingMore,
    error,
    hasMore,
    fetchImages,
    resetImages,
  } = useImageFetch();

  useEffect(() => {
    fetchImages(query, 1, false);
  }, []);

  useEffect(() => {
    if (page > 1) {
      fetchImages(query, page, true);
    }
  }, [page]);

  useInfiniteScroll(() => {
    if (!loadingMore && hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  }, [loadingMore, hasMore, loading]);

  const handleSearch = () => {
    if (query.trim()) {
      setPage(1);
      resetImages();
      fetchImages(query, 1, false);
      setShowFavorites(false);
    }
  };

  const handleCategoryClick = (cat) => {
    const searchTerm = cat === "Trending" ? "nature" : cat;
    setQuery(searchTerm);
    setPage(1);
    resetImages();
    setShowFavorites(false);
    fetchImages(searchTerm, 1, false);
  };

  const displayImages = showFavorites ? favorites : images;

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      {/* Navbar */}
      <Navbar
        query={query}
        setQuery={setQuery}
        onSearch={handleSearch}
        favorites={favorites}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
      />

      {/* Categories */}
      <Categories handleCategoryClick={handleCategoryClick} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {showFavorites && (
          <FavoritesHeader
            count={favorites.length}
            onBack={() => setShowFavorites(false)}
          />
        )}

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <ImageGrid
              images={displayImages}
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />

            {/* Infinite Loader */}
            {loadingMore && !showFavorites && (
              <div className="flex flex-col items-center justify-center py-10">
                <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 sm:border-3 border-violet-500/30 border-t-violet-500 rounded-full animate-spin"></div>
                <p className="mt-3 text-gray-400 text-xs sm:text-sm">
                  Loading more...
                </p>
              </div>
            )}

            {/* End Message */}
            {!hasMore && images.length > 0 && !showFavorites && (
              <div className="text-center py-10">
                <p className="text-gray-500 text-xs sm:text-sm">
                  That's all for now
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;
