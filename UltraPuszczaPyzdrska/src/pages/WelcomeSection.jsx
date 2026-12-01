import React, {useState, useEffect} from 'react';
import { Row, Col, Typography, theme, Card, Button, Grid } from 'antd';
import calendar from '/ultra-puszcza-pyzdrska-logo.webp';
import bg from '/bg_welcome.webp';
import 'animate.css';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;
const { useToken } = theme;
const { useBreakpoint } = Grid;

const WelcomeSection = () => {
  const { token } = useToken();
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const glassStyle = {
    background: 'rgba(255, 255, 255, 0.49)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
    padding: isMobile ? '1rem' : '2rem',
    width: '100%',
    maxWidth: '1200px',
  };

  return (
    <div
      style={{
        padding: isMobile ? '4rem 1rem' : '6rem 2rem',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Card
        style={{ ...glassStyle, animationDuration: '0.8s' }}
        className="animate__animated animate__slideInDown--short"
      >
        <Row
          gutter={[32, 32]}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            padding: isMobile ? '1rem' : '2rem',
          }}
        >
          <Col xs={24} md={12}>
            <Typography>
              <Title
                level={isMobile ? 3 : 1}
                style={{
                  color: token.colorTextBase,
                  borderBottom: '2px solid black',
                  paddingBottom: '10px',
                  fontSize: isMobile ? '28px' : '42px',
                  textAlign: isMobile ? 'center' : 'left',
                }}
              >
                ULTRA PUSZCZA
              </Title>
              <Paragraph
                style={{
                  color: token.colorTextBase,
                  fontSize: isMobile ? 16 : 18,
                  textAlign: isMobile ? 'center' : 'left',
                  marginBottom: '2rem',
                }}
              >
                Otwarty bieg ultra przez lasy, wydmy i polany Puszczy Pyzdrskiej – bez opłat, zapisów i limitu czasu.
                <br />
                <strong>III edycja: 31 lipca 2027</strong>, z Pyzdr do Stawiszyna, nową trasą przez sam środek Puszczy.
                <br />
                Dołącz w dowolnym miejscu i przebiegnij tyle, ile chcesz – 1 km czy całą trasę.
              </Paragraph>
            </Typography>
            <div style={{ textAlign: isMobile ? 'center' : 'center' }}>
              <Link to="#informacje-o-biegu">
                <Button
                  type="primary"
                  size="large"
                  style={{
                    padding: isMobile ? '12px 32px' : '16px 48px',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    borderRadius: '8px',
                    background: `linear-gradient(135deg, ${token.colorPrimary}, ${token.colorPrimaryActive})`,
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
                    border: 'none',
                    transition: 'all 0.3s ease-in-out',
                    color: token.colorTextBase,
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  ZOBACZ WIĘCEJ
                </Button>
              </Link>
              
            </div>
          </Col>

          <Col xs={24} md={12} style={{ textAlign: 'center' }}>
            <img
              src={calendar}
              alt="Ultra Puszcza logo"
              width={345}
              height={241}
              fetchPriority="high"
              style={{
                maxWidth: isMobile ? '220px' : '400px',
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: '10px',
              }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default WelcomeSection;
