import React from 'react';
import { Row, Col, Typography, Button, theme, Grid } from 'antd';
import { useInView } from 'react-intersection-observer';
import 'animate.css';
import { FacebookFilled, QuestionCircleFilled } from '@ant-design/icons';
import calendar from '/calendar.webp';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;
const { useToken } = theme;
const { useBreakpoint } = Grid;

const RunInfoSection = () => {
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
      }}
      id="informacje-o-biegu"
    >
      <Row gutter={[32, 32]} align="middle" justify="center">
        <Col
          xs={24}
          md={18}
          ref={ref}
          className={inView ? 'animate__animated animate__fadeInLeft--short' : 'display_none'}
        >
          <div
            style={{
              padding: isMobile ? '2rem' : '4rem 2rem',
              background: '#F0F9F4',
              borderRadius: '16px',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              color: token.colorTextBase,
            }}
          >
            <Row gutter={[16, 16]} align="middle">
              {/* Lewa kolumna */}
              <Col xs={24} md={12} style={{ textAlign: 'center' }}>
                <Title level={4} style={{ marginBottom: '1rem' }}>
                  📅 ZAREZERWUJ DATĘ!
                </Title>
                <img
                  src={calendar}
                  alt="Kalendarz Ultra Puszcza Pyzdrska"
                  style={{
                    width: '100%',
                    maxWidth: '320px',
                    borderRadius: '16px',
                  }}
                />
              </Col>

              <Col xs={24} md={12}>
                <Title level={isMobile ? 4 : 1}>
                🔥 Epicki bieg – 125 km <br /> przez Puszczę Pyzdrską
                </Title>
                <Paragraph style={{ fontSize: isMobile ? 18: 20, marginTop: isMobile ? 10 : 30, lineHeight: 1.8 }}>
                  W sierpniu 2025 ruszam w samotną ultra-przygodę przez wydmy, lasy i polany zwane
                  „Wielkopolskimi Bieszczadami”.
                </Paragraph>
                <Paragraph style={{ fontSize: isMobile ? 18 : 20, lineHeight: 1.8 }}>
                  <strong>Dołącz do mnie na własnych zasadach!</strong> <br />
                  Biegniesz ile chcesz, gdzie chcesz. 1 km, 10 km, a może ultra? <br />
                  Każdy krok to <strong>Twoja</strong> historia! 💪
                </Paragraph>

                <ul style={{
                  listStyle: 'none',
                  paddingLeft: 0,
                  fontSize: 18,
                  marginTop: '1rem',
                  marginBottom: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start' }}>
                    <span style={{ marginRight: '0.75rem' }}>🌳</span>
                    <span>Poczujesz puls natury – las, wiatr, wolność.</span>
                  </li>
                  <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start' }}>
                    <span style={{ marginRight: '0.75rem' }}>🤝</span>
                    <span>Dołączysz do biegowej paczki, która żyje pasją!</span>
                  </li>
                  <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start' }}>
                    <span style={{ marginRight: '0.75rem' }}>⚡</span>
                    <span>Złapiesz sierpniowy flow i przekroczysz swoje granice!</span>
                  </li>
                </ul>
                <a
                  href="https://www.facebook.com/events/1381763299695137"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    type="primary"
                    size="large"
                    icon={<FacebookFilled />}
                    style={{
                      marginTop: 16,
                      backgroundColor: token.colorPrimary,
                      borderColor: token.colorPrimary,
                      width: '100%',
                      maxWidth: 350,
                      fontSize: isMobile ? 15 : 20
                    }}
                  >
                    Dołącz do wydarzenia
                  </Button>
                </a>
                <br />
                <Link
                  to="/#faq"
                >
                  <Button
                    type="primary"
                    size="large"
                    icon={<QuestionCircleFilled />}
                    style={{
                      marginTop: 16,
                      backgroundColor: token.colorPrimary,
                      borderColor: token.colorPrimary,
                      width: '100%',
                      maxWidth: 350,
                      fontSize: isMobile ? 15 : 20
                    }}
                  >
                    Najczęściej zadawane pytania
                  </Button>
                </Link>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </section>
  );
};

export default RunInfoSection;
