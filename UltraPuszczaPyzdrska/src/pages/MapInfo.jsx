import React from 'react';
import { Row, Col, Typography, Button, theme, Grid, Space } from 'antd';
import { useInView } from 'react-intersection-observer';
import 'animate.css';
import mapJPG from '/ultra-puszcza_127.jpg';
import mapPDF from '/Puszcza_Pyzdrska_127km.pdf';
import PlotarouteMap from '../components/PlotarouteMap';
import { LuFileText, LuImage, LuMap } from 'react-icons/lu';
import IconBadge from '../components/IconBadge';

const { Title } = Typography;
const { useToken } = theme;
const { useBreakpoint } = Grid;

const MapInfo = () => {
  const { token } = useToken();
  const screens = useBreakpoint();
  const isMobile = !screens.lg;

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      style={{
        padding: isMobile ? '4rem 1rem' : '6rem 2rem',
        backgroundColor: '#F6FFF9',
      }}
      id="mapa-biegu"
    >
      <Row gutter={[32, 32]} align="middle" justify="center">
        <Col
          xs={24}
          md={20}
          ref={ref}
          className={inView ? 'animate__animated animate__jackInTheBox' : 'display_none'}
        >
          <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <IconBadge icon={LuMap} size={56} style={{ marginBottom: '0.75rem' }} />
            <Title level={2} style={{ marginBottom: '2rem', color: token.colorTextBase }}>
              Trasa poprzednich edycji – dookoła Puszczy
            </Title>
            <p style={{ fontSize: 17, marginTop: '-1rem', marginBottom: '2rem', color: token.colorTextBase }}>
              W 2027 biegniemy nową trasą – przez środek Puszczy, z Pyzdr do Stawiszyna.
              Mapa nowej trasy pojawi się wkrótce.
            </p>

            <div style={{ borderRadius: 12, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
              <PlotarouteMap />
            </div>

            <Space size="large" style={{ marginTop: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Button
                icon={<LuImage />}
                size="large"
                href={mapJPG}
                target="_blank"
                rel="noopener noreferrer"
              >
                Otwórz mapę (JPG)
              </Button>

              <Button
                icon={<LuFileText />}
                size="large"
                href={mapPDF}
                download
                type="primary"
              >
                Pobierz mapę (PDF)
              </Button>
            </Space>
          </div>
        </Col>
      </Row>
    </section>
  );
};

export default MapInfo;
