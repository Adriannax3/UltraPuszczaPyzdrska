import React from 'react';
import { ConfigProvider, theme } from 'antd';
import AppRouter from './router/index';
import { HelmetProvider } from 'react-helmet-async';

function App() {
  return (
    <HelmetProvider>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#5e8f3a',
            colorBgBase: '#f5f2ea',
            colorTextBase: '#1b2622',
            colorLink: '#2f6b2a',
            fontFamily: '"Montserrat", system-ui, sans-serif',
            borderRadius: 10,
          },
          algorithm: theme.defaultAlgorithm,
        }}
      >
        <AppRouter />
      </ConfigProvider>
    </HelmetProvider>
  );
}

export default App;
