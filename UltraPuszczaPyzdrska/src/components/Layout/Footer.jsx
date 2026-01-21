import React from 'react';
import { Layout, Typography, Row, Col } from 'antd';

const { Footer } = Layout;
const { Text, Link } = Typography;

const FooterSection = () => {
  return (
    <Footer style={{ backgroundColor: '#f0f2f5', padding: '20px 20px' }}>
      <Row justify="space-between" align="middle">
        <Col xs={24} md={24} style={{ textAlign: 'center' }}>
          <Text type="secondary" style={{ fontSize: 15 }}>
            © {new Date().getFullYear()} Ultra Puszcza Pyzdrska. Wszelkie prawa zastrzeżone.
          </Text>
        </Col>
      </Row>
    </Footer>
  );
};

export default FooterSection;
