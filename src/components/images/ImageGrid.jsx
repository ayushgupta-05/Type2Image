import React from "react";
import ImageCard from "./ImageCard";

const ImageGrid = ({ images, onToggleFavorite, isFavorite }) => {
  return (
    <div
      className="
        columns-1
        sm:columns-2
        lg:columns-3
        xl:columns-4
        gap-4
        space-y-4
      "
    >
      {images.map((img) => (
        <div key={img.id} className="break-inside-avoid">
          <ImageCard
            img={img}
            onToggleFavorite={onToggleFavorite}
            isFavorite={isFavorite(img.id)}
          />
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
