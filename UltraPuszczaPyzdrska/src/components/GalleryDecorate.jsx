import React, { useState } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import './GalleryDecorate.css';

import photo1 from '/photo1.jpg';
import photo2 from '/photo2.jpg';
import photo3 from '/photo3.jpg';
import photo4 from '/photo2.jpg';
import photo5 from '/photo1.jpg';

const photos = [
  { src: photo1, caption: 'Start w Pyzdrach' },
  { src: photo2, caption: 'Leśny etap 23 km' },
  { src: photo3, caption: 'Wydmy i mgła' },
  { src: photo4, caption: 'Bieg przez polanę' },
  { src: photo5, caption: 'Meta na skraju lasu' },
];

const GalleryDecorate = () => {
  const [index, setIndex] = useState(0);
  const visibleCount = 3;

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % photos.length);
  };

  const getClass = (i) => {
    const relIndex = (i - index + photos.length) % photos.length;
    if (relIndex === 0) return 'active';
    if (relIndex === 1 || relIndex === photos.length - 1) return 'next';
    if (relIndex === photos.length - 1 || relIndex === photos.length - 2) return 'prev';
    return '';
  };

  return (
    <div className="gallery_wrapper">
      <button onClick={handlePrev} className="nav_button left" aria-label="Poprzednie zdjęcie"><LuChevronLeft /></button>
      <div className="carousel_container">
        <div className="carousel_track">
          {photos.map((item, idx) => (
            <div className={`carousel_item ${getClass(idx)}`} key={idx}>
              <div className="polaroid">
                <img src={item.src} alt={item.caption} loading="lazy" />
                <div className="caption">{item.caption}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button onClick={handleNext} className="nav_button right" aria-label="Następne zdjęcie"><LuChevronRight /></button>
    </div>
  );
};

export default GalleryDecorate;
