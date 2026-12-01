import React, { useEffect, useState } from 'react';
import {
  Layout,
  Menu,
  theme,
  Typography,
  Drawer,
  Button,
} from 'antd';
import {
  MenuOutlined,
  SolutionOutlined,
  EnvironmentOutlined,
  TeamOutlined,
  RadarChartOutlined,
  ReadOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import logo from '/ultra-puszcza-pyzdrska-logo.webp';

const { Header } = Layout;
const { useToken } = theme;
const { Title } = Typography;

const Navbar = () => {
  const { token } = useToken();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isWide, setIsWide] = useState(window.innerWidth >= 1200);

  useEffect(() => {
    const handleResize = () => {
      setIsWide(window.innerWidth >= 1200);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    {
      key: 'index',
      label: <Link to="/">Strona główna</Link>,
      icon: <SolutionOutlined />,
    },
    {
      key: 'running-map',
      label: <Link to="/#mapa-biegu">Mapa</Link>,
      icon: <EnvironmentOutlined />,
    },
    {
      key: 'organizator',
      label: <Link to="/#organizator">Organizator</Link>,
      icon: <TeamOutlined />,
    },
    {
      key: 'pyzdry-forest',
      label: <Link to="/#puszcza-pyzdrska">Puszcza</Link>,
      icon: <RadarChartOutlined  />,
    },
    {
      key: 'ultra-puszcza-blog',
      label: <Link to="/blog">Blog</Link>,
      icon: <ReadOutlined />,
    },
  ];

  return (
    <>
      <Header
        style={{
          backgroundColor: token.colorBgBase,
          borderBottom: `1px solid ${token.colorBorder}`,
          padding: isWide ? '0 6rem' : '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
          maxWidth: '100vw',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12}}>
          <img src={logo} alt="Logo" width={57} height={40} style={{ height: 40, width: "auto" }} />
          <Title
            level={isWide ? 4 : 5}
            style={{
              margin: 0,
              color: token.colorTextBase,
              fontWeight: 600,
              letterSpacing: '0.5px',
              whiteSpace: 'nowrap',
            }}
          >
            Ultra Puszcza Pyzdrska
          </Title>
        </Link>

        {isWide ? (
          <Menu
            mode="horizontal"
            items={menuItems}
            style={{
              backgroundColor: 'transparent',
              borderBottom: 'none',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'flex-end',
              minWidth: 600
            }}
            defaultSelectedKeys={['index']}
          />
        ) : (
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setDrawerOpen(true)}
            style={{ fontSize: 20 }}
          />
        )}
      </Header>

      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
      >
        <Menu
          mode="vertical"
          items={menuItems}
          onClick={() => setDrawerOpen(false)}
          sx={{border: 'none'}}
        />
      </Drawer>
    </>
  );
};

export default Navbar;
