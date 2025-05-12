import React from 'react';
import { Layout, Typography } from 'antd';

const { Footer } = Layout;
const { Text } = Typography;

const FooterSection = () => {
  return (
    <Footer style={{ textAlign: 'center' }}>
      <Text type="secondary">© {new Date().getFullYear()} Ultra Puszcza Pyzdrska. Wszelkie prawa zastrzeżone.</Text>
    </Footer>
  );
};

export default FooterSection;
