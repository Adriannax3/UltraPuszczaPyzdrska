import React from 'react';
import { Result, Button, Typography, theme, Card } from 'antd';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import bg from '/topography.svg';

const { Title, Paragraph } = Typography;
const { useToken } = theme;

function NotFound() {
  const navigate = useNavigate();
  const { token } = useToken();

  return (
    <>
      <Helmet>
        <title>404 – Nie znaleziono strony | Ultra Puszcza Pyzdrska</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div
        style={{
          backgroundColor: token.colorPrimary,
          backgroundImage: `url(${bg})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        <Card
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.33)',
            borderRadius: '16px',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)', // Safari support
            border: '1px solid rgba(255, 255, 255, 0.2)',
            maxWidth: 500,
            width: '100%',
          }}
          bodyStyle={{ padding: '2rem' }}
        >
          <Result
            status="404"
            title={<Title style={{ color: '#fff' }}>404</Title>}
            subTitle={
              <Paragraph style={{ color: '#fff' }}>
                Przepraszamy, ale ta strona nie istnieje lub została przeniesiona.
              </Paragraph>
            }
            extra={
              <Button type="primary" size="large" onClick={() => navigate('/')}>
                Powrót na stronę główną
              </Button>
            }
          />
        </Card>
      </div>
    </>
  );
}

export default NotFound;
