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
            colorPrimary: '#a6cd78',
            colorBgBase: '#F0F9F4',
            colorTextBase: '#2F3E3F',
            colorAccent: '#3a5a40'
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
