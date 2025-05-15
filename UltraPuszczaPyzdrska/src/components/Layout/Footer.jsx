import React from 'react';
import { Layout, Typography, Row, Col } from 'antd';
import logoPingSerwis from '/ping-serwis.png';

const { Footer } = Layout;
const { Text, Link } = Typography;

const FooterSection = () => {
  return (
    <Footer style={{ backgroundColor: '#f0f2f5', padding: '10px 20px' }}>
      <Row justify="space-between" align="middle">
        <Col xs={24} md={12} style={{ textAlign: 'center' }}>
          <Text type="secondary" style={{ fontSize: 15 }}>
            © {new Date().getFullYear()} Ultra Puszcza Pyzdrska. Wszelkie prawa zastrzeżone.
          </Text>
        </Col>
        <Col xs={24} md={12} style={{ textAlign: 'center' }}>
          <Text type="secondary" style={{ fontSize: 15 }}>
            Strona zrealizowana przez{' '}
            <Link href="https://ping-serwis.pl" target="_blank" rel="noopener noreferrer">
              <img
                src={logoPingSerwis}
                alt="PingSerwis"
                className="footer-logo"
              />
            </Link>
          </Text>
        </Col>
      </Row>
    </Footer>
  );
};

export default FooterSection;
