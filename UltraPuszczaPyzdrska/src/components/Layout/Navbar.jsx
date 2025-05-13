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
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import logo from '/ultra-puszcza-pyzdrska-logo.png';

const { Header } = Layout;
const { useToken } = theme;
const { Title } = Typography;

const Navbar = () => {
  const { token } = useToken();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isWide, setIsWide] = useState(window.innerWidth >= 1400);

  useEffect(() => {
    const handleResize = () => {
      setIsWide(window.innerWidth >= 1400);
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
      icon: <SolutionOutlined />,
    },
    {
      key: 'organizator',
      label: <Link to="/#organizator">Organizator</Link>,
      icon: <SolutionOutlined />,
    },
    {
      key: 'pyzdry-forest',
      label: <Link to="/#puszcza-pyzdrska">Puszcza</Link>,
      icon: <SolutionOutlined />,
    },
  ];

  return (
    <>
      <Header
        style={{
          backgroundColor: token.colorBgBase,
          borderBottom: `1px solid ${token.colorBorder}`,
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
          position: 'relative',
        }}
      >
        {!isWide && (
          <div style={{ position: 'absolute', right: 24 }}>
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setDrawerOpen(true)}
              style={{ fontSize: 20 }}
            />
          </div>
        )}
        <Link to ="/" style={{ display: 'contents'}}>
          <div
            style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            
            <img src={logo} alt="Logo" style={{ height: 40 }} />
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
          </div>
        </Link>

        {isWide && (
          <div style={{ marginLeft: 'auto' }}>
            <Menu
              mode="horizontal"
              items={menuItems}
              style={{
                backgroundColor: 'transparent',
                borderBottom: 'none',
                fontWeight: 500,
                minWidth: '530px',
                width: '100%'
              }}
              defaultSelectedKeys={['index']}
            />
          </div>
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
        />
      </Drawer>
    </>
  );
};

export default Navbar;
