import React, { useEffect, useState } from 'react';
import {
  Layout,
  Menu,
  theme,
  Typography,
  Drawer,
  Button,
} from 'antd';
import { LuMenu } from 'react-icons/lu';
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
    },
    {
      key: 'running-map',
      label: <Link to="/#mapa-biegu">Mapa</Link>,
    },
    {
      key: 'organizator',
      label: <Link to="/#organizator">Organizator</Link>,
    },
    {
      key: 'pyzdry-forest',
      label: <Link to="/#puszcza-pyzdrska">Puszcza</Link>,
    },
    {
      key: 'ultra-puszcza-blog',
      label: <Link to="/blog">Blog</Link>,
    },
  ];

  return (
    <>
      <Header
        className="site-header"
        style={{
          padding: isWide ? '0 6rem' : '0 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
          maxWidth: '100vw',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12}}>
          <img src={logo} alt="Logo" width={57} height={40} style={{ height: 40, width: "auto" }} />
          <span className="site-header__brand">Ultra Puszcza Pyzdrska</span>
        </Link>

        {isWide ? (
          <Menu
            mode="horizontal"
            items={menuItems}
            className="site-header__menu"
            style={{
              backgroundColor: 'transparent',
              borderBottom: 'none',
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
            icon={<LuMenu />}
            aria-label="Otwórz menu"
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
