import React from 'react';
import styles from './ImageCard.module.css';

function ImageCard({ image, place, stamp, onError }) {
  return (
    <div className={styles.imageCard}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={place} onError={onError} />
        <img className={styles.stamp} src={stamp} alt={place + ' stamp'} />
      </div>
      <div className={styles.placeName}>{place}</div>
    </div>
  );
}

export default ImageCard;
