import React from 'react';
import Navbar from './Navbar';
import FooterSection from './Footer';
import { Outlet } from 'react-router-dom';
import { Layout } from 'antd';

const { Content } = Layout;

const MainLayout = () => {
    
  return (
    <Layout>
      <Navbar />
      <Content style={{ minHeight: '100vh', height:'auto' }}>
        <Outlet />
      </Content>
      <FooterSection />
    </Layout>
  );
};

export default MainLayout;
