import React, { useState } from 'react';
import { Image } from 'antd';

import img1 from '/puszcza_pyzdrska.webp';
import img2 from '/puszcza-pyzdrska-2.webp';
import img3 from '/puszcza-pyzdrska-3.webp';
import img4 from '/puszcza-pyzdrska-4.webp';
import img5 from '/puszcza-pyzdrska-8.webp';
import img6 from '/puszcza-pyzdrska-7.webp';
import img7 from '/puszcza-pyzdrska-6.webp';
import img8 from '/puszcza-pyzdrska-5.webp';

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

/** Pas zdjęć z Puszczy – po kliknięciu podgląd (antd) ze strzałkami, zoomem i licznikiem. */
const MiniGallery = () => {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  return (
    <section className="photo-strip" aria-label="Zdjęcia z Puszczy Pyzdrskiej">
      {images.map((src, index) => (
        <button
          key={src}
          type="button"
          className="photo-strip__item zoom"
          onClick={() => {
            setCurrent(index);
            setOpen(true);
          }}
          aria-label={`Powiększ zdjęcie ${index + 1} z ${images.length}`}
        >
          <img src={src} loading="lazy" alt={`Puszcza Pyzdrska ${index + 1}`} />
        </button>
      ))}

      <Image.PreviewGroup
        items={images}
        preview={{
          visible: open,
          current,
          onChange: (next) => setCurrent(next),
          onVisibleChange: (visible) => setOpen(visible),
        }}
      />
    </section>
  );
};

export default MiniGallery;
