import React, { useState } from 'react';
import { Row, Col, theme, Grid } from 'antd';
import 'react-image-lightbox/style.css';
import Lightbox from 'react-image-lightbox';

import img1 from '/puszcza_pyzdrska.jpg';
import img2 from '/puszcza-pyzdrska-2.jpg';
import img3 from '/puszcza-pyzdrska-3.jpg';
import img4 from '/puszcza-pyzdrska-4.jpg';
import img5 from '/puszcza-pyzdrska-8.jpg';
import img6 from '/puszcza-pyzdrska-7.jpg';
import img7 from '/puszcza-pyzdrska-6.jpg';
import img8 from '/puszcza-pyzdrska-5.jpg';

const { useToken } = theme;
const { useBreakpoint } = Grid;

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

const MiniGallery = () => {
  const { token } = useToken();
  const screens = useBreakpoint();
  const isMobile = !screens.lg;

  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  return (
    <section
      style={{
        backgroundColor: token.colorPrimary,
        padding: 0,
        overflow: 'hidden',
      }}
    >
      <Row
        gutter={0}
        justify="center"
        align="middle"
        style={{
          width: '100%',
          margin: 0,
          padding: 0,
          flexWrap: 'wrap',
          height: isMobile ? 'auto' : '600px',
        }}
      >
        {images.map((src, index) => (
          <Col
            key={index}
            xs={12}
            sm={8}
            md={6}
            style={{
              padding: 0,
              margin: 0,
              height: isMobile ? '50vw' : '300px',
              cursor: 'pointer',
            }}
            onClick={() => {
              setPhotoIndex(index);
              setIsOpen(true);
            }}
          >
            <img
              src={src}
              alt={`Puszcza Pyzdrska ${index + 1}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </Col>
        ))}
      </Row>

      {isOpen && (
        <Lightbox
          mainSrc={images[photoIndex]}
          nextSrc={images[(photoIndex + 1) % images.length]}
          prevSrc={images[(photoIndex + images.length - 1) % images.length]}
          onCloseRequest={() => setIsOpen(false)}
          onMovePrevRequest={() =>
            setPhotoIndex((photoIndex + images.length - 1) % images.length)
          }
          onMoveNextRequest={() =>
            setPhotoIndex((photoIndex + 1) % images.length)
          }
        />
      )}
    </section>
  );
};

export default MiniGallery;
