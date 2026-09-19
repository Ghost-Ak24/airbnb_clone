import React from 'react';
import { Icon } from './Icon';
import { photos } from '../data/photos';

export function Gallery({ onOpenPhoto, onOpenTour }) {
  const featuredPhotos = [0, 6, 2, 7, 3];
  return <section className="gallery" aria-label="Property photos">
    {featuredPhotos.map((photoIndex, tileIndex) => <button key={photoIndex} className={`gallery-tile tile-${tileIndex}`} onClick={() => onOpenPhoto(photoIndex)} aria-label={`Open photo ${photoIndex + 1}`}><img src={photos[photoIndex]} alt="Amor De Goa apartment" /></button>)}
    <button className="show-photos" onClick={onOpenTour}><Icon name="grid" size={17} />Show all photos</button>
  </section>;
}
