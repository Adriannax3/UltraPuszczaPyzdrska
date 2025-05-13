import React, {useEffect} from 'react';
import { Card, Typography, Row, Col, theme } from 'antd';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import logoImg from '/ultra-puszcza-pyzdrska-logo.png';
import bg from '/topography.svg';
import Build from './Build';
import RunInfoSection from './RunInfoSection';
import WelcomeSection from './WelcomeSection';
import MapInfo from './MapInfo';
import Mission from './Mission';
import MiniGallery from '../components/MiniGallery';
import Organizator from './Organizator';
import FAQ from './FAQ';
import { useLocation } from 'react-router-dom';


const { Title, Paragraph } = Typography;
const { useToken } = theme;

function Index() {
  const { token } = useToken();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <section
      justify="center"
      align="middle"
      style={{
        backgroundColor: token.colorPrimary,
        backgroundImage: `url(${bg})`,
        height: '100%',
      }}
    >       
        <WelcomeSection />
        <RunInfoSection />
        <MapInfo />
        <Mission />
        <MiniGallery />
        <Organizator />
        <FAQ />
    </section>
  );
}

export default Index;
