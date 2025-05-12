import React from 'react';
import { Card, Typography, Row, Col, theme } from 'antd';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import logoImg from '/ultra-puszcza-pyzdrska-logo.png';
import bg from '/topography.svg';

const { Title, Paragraph } = Typography;
const { useToken } = theme;

function Build() {
  const { token } = useToken();

  return (
    <Row
      justify="center"
      align="middle"
      style={{
        height: '100vh',
        backgroundColor: token.colorPrimary,
        backgroundImage: `url(${bg})`,
        padding: '1rem',
      }}
    >
      <Col>
        <Card
          style={{
            padding: 24,
            textAlign: 'center',
            maxWidth: 500,
            backgroundColor: token.colorBgBase,
            borderRadius: 12,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            
          }}
        >
          <img
            src={logoImg}
            alt="Strona w budowie"
            style={{ maxWidth: '300px', height: 'auto', marginBottom: 24 }}
          />

          <Typography>
            <Title level={3} style={{ color: token.colorPrimary }}>
              Strona w budowie
            </Title>
            <Paragraph style={{ color: token.colorTextBase }}>
              Dziękujemy za cierpliwość. Wkrótce wracamy z nową wersją strony!
            </Paragraph>
          </Typography>

          <DotLottieReact
              src="https://lottie.host/b79e91e3-0a25-4661-8e69-038b6cb2dbda/LDiYmKAtyl.lottie"
              loop
              autoplay
            />
        </Card>
      </Col>
    </Row>
  );
}

export default Build;
