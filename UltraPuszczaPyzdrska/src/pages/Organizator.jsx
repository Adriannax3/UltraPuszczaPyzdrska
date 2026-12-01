import React from 'react';
import { Row, Col, Typography, theme, Grid, Card, Space, Button } from 'antd';
import { useInView } from 'react-intersection-observer';
import 'animate.css';
import organizerPhoto from '/photo2.jpg';
import { FacebookOutlined, InstagramOutlined } from '@ant-design/icons';
import { SiStrava } from 'react-icons/si';
import { LuUser } from 'react-icons/lu';
import IconBadge from '../components/IconBadge';

const { Title, Paragraph } = Typography;
const { useToken } = theme;
const { useBreakpoint } = Grid;

const Organizator = () => {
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
        minHeight: isMobile ? 'auto' : '100vh',
        padding: isMobile ? '4rem 1rem' : '0 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      id="organizator"
    >
      <Row
        gutter={[32, 32]}
        align="middle"
        justify="center"
        style={{ width: '100%', maxWidth: 1200 }}
      >
        <Col
          xs={24}
          md={20}
          ref={ref}
          className={inView ? 'animate__animated animate__fadeInUp--short' : 'display_none'}
        >
          <Row gutter={[32, 32]} align="middle">
            {/* Tekst po lewej */}
            <Col xs={24} md={24}>
              <Card
                title={
                  <Title level={2} style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
                    <IconBadge icon={LuUser} size={44} />
                    Organizator
                  </Title>
                }
                style={{
                  borderRadius: '16px',
                  background: '#ffffff',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                  padding: isMobile ? '1rem' : '4rem 2rem',
                }}
              >
                    
              <div
                style={{
                  float: 'right',
                  maxWidth: isMobile ? '250px' : '300px',
                  width: '100%',
                  margin: 10
                }}
              >
                <img
                  src={organizerPhoto}
                  alt="Organizator Paweł"
                  loading="lazy"
                  className="fancy-frame"
                  style={{
                    width: '100%',
                    height: 'auto',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>

              <Paragraph style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.8, marginTop: '1rem' }}>
                Cześć! Nazywam się Paweł i jestem organizatorem pierwszej edycji biegu Ultra Puszcza.  
                Pomysł narodził się z miłości do natury, biegania i Puszczy Pyzdrskiej – miejsca, które uważam
                za jedno z najbardziej niedocenianych w Polsce.  
                <br /><br />
                Moim celem jest stworzenie wydarzenia, które nie tylko będzie sportowym wyzwaniem, ale także przestrzenią
                do spotkania ludzi z podobną pasją.  
                <br /><br />
                Na co dzień działam w internecie jako <strong>Running Farmer</strong> – czyli biegający farmer.
                Dzielę się codziennością, treningami i życiem w rytmie natury.
                <br />
                Zapraszam Cię na moje profile społecznościowe – tam znajdziesz kulisy przygotowań i więcej informacji:
                </Paragraph>
                <div style={{ marginTop: '1.5rem', fontSize: '28px' }}>
                <a
                    href="https://www.facebook.com/profile.php?id=100093609311017"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ marginRight: '20px', color: '#1877f2' }}
                >
                    <FacebookOutlined />
                </a>

                <a
                    href="https://www.instagram.com/running_farmer_/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ marginRight: '20px', color: '#e4405f' }}
                >
                    <InstagramOutlined />
                </a>

                <a
                    href="https://www.strava.com/athletes/31237080?utm_source=android_share&utm_medium=social&share_sig=W09H3LE51738703868"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#fc4c02' }}
                >
                    <SiStrava />
                </a>
                </div>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </section>
  );
};

export default Organizator;
