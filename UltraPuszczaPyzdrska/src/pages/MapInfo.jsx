import React from 'react';
import { useInView } from 'react-intersection-observer';
import 'animate.css';
import mapJPG from '/ultra-puszcza_127.jpg';
import mapPDF from '/Puszcza_Pyzdrska_127km.pdf';
import PlotarouteMap from '../components/PlotarouteMap';
import { LuFileText, LuImage } from 'react-icons/lu';

const MapInfo = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section className="section" id="mapa-biegu">
      <div
        ref={ref}
        className={`container ${inView ? 'animate__animated animate__fadeInUp--short' : 'display_none'}`}
      >
        <div className="map-info__head">
          <div>
            <span className="eyebrow">Mapa</span>
            <h2 className="display map-info__title">Trasa poprzednich edycji</h2>
          </div>
          <p className="lead map-info__lead">
            Tak wyglądała pętla dookoła Puszczy. W 2027 biegniemy nową trasą – przez środek Puszczy,
            z Pyzdr do Stawiszyna. Mapa nowej trasy pojawi się wkrótce.
          </p>
        </div>

        <div className="map-info__map">
          <PlotarouteMap />
        </div>

        <div className="map-info__actions">
          <a className="btn btn-dark" href={mapPDF} download>
            <LuFileText aria-hidden="true" /> Pobierz mapę (PDF)
          </a>
          <a className="run-info__link" href={mapJPG} target="_blank" rel="noopener noreferrer">
            <LuImage aria-hidden="true" /> Otwórz mapę (JPG)
          </a>
        </div>
      </div>
    </section>
  );
};

export default MapInfo;
