import React, { useState } from 'react';
import ImageCard from './ImageCard';
import { travelImages } from '../data/travelImages';
import styles from './Gallery.module.css';

function Gallery() {
  // Only show between 4 and 8 images
  const imagesToShow = travelImages.slice(0, 8);
  const [errorImages, setErrorImages] = useState([]);

  const handleImageError = (id) => {
    setErrorImages((prev) => [...prev, id]);
  };

  if (imagesToShow.length < 4) {
    return <div className={styles.galleryMessage}>More images are needed to display the gallery.</div>;
  }

  return (
    <div className={styles.galleryGrid}>
      {imagesToShow.map((img) => (
        <ImageCard
          key={img.id}
          image={errorImages.includes(img.id) ? '/placeholder.png' : img.image}
          place={img.place}
          stamp={img.stamp}
          onError={() => handleImageError(img.id)}
        />
      ))}
    </div>
  );
}

export default Gallery;
