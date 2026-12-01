import React, { useEffect } from 'react';
import RunInfoSection from './RunInfoSection';
import WelcomeSection from './WelcomeSection';
import MapInfo from './MapInfo';
import Mission from './Mission';
import MiniGallery from '../components/MiniGallery';
import StatsBand from '../components/StatsBand';
import Editions from '../components/Editions';
import Organizator from './Organizator';
import FAQ from './FAQ';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';


function Index() {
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
    <>
      <Helmet>
        <title>Ultra Puszcza Pyzdrska – Strona główna</title>
        <meta
          name="description"
          content="Zapraszamy do biegu przez serce Puszczy Pyzdrskiej. Trasy, mapa, organizatorzy, galeria – wszystko, czego potrzebujesz!"
        />
        <meta property="og:title" content="Ultra Puszcza Pyzdrska" />
        <meta property="og:description" content="Bieg przez dziką naturę Wielkopolski!" />
        <meta property="og:image" content="/images/og-image.jpg" />
        <meta
          name="keywords"
          content="bieg, puszcza pyzdrska, bieganie wielkopolska, ultra bieg, bieg leśny, szlak nadwarciański, biegi terenowe"
        />
      </Helmet>

        <WelcomeSection />
        <StatsBand />
        <RunInfoSection />
        <Editions />
        <MapInfo />
        <Mission />
        <MiniGallery />
        <section className="topo-section">
          <Organizator />
          <FAQ />
        </section>
    </>
  );
}

export default Index;
