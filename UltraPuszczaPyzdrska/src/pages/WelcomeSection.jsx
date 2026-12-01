import React from 'react';
import { Link } from 'react-router-dom';
import { LuArrowDown, LuFacebook, LuFlag, LuMapPin, LuHeart, LuInfinity } from 'react-icons/lu';
import 'animate.css';

const FB_EVENT = 'https://www.facebook.com/events/1064893433045718';

const facts = [
  { icon: LuMapPin, label: 'Start', value: 'Pyzdry' },
  { icon: LuFlag, label: 'Meta', value: 'Stawiszyn' },
  { icon: LuHeart, label: 'Wpisowe', value: '0 zł' },
  { icon: LuInfinity, label: 'Dystans', value: 'Ile chcesz' },
];

const WelcomeSection = () => (
  <section className="hero">
    <div className="hero__inner container">
      <div
        className="hero__content animate__animated animate__slideInDown--short"
        style={{ animationDuration: '0.8s' }}
      >
        <span className="eyebrow">III edycja · 31 lipca 2027</span>
        <h1 className="display hero__title">
          Ultra
          <br />
          Puszcza
        </h1>
        <p className="hero__lead">
          Otwarty bieg ultra przez lasy, wydmy i polany Puszczy Pyzdrskiej – bez opłat, zapisów i
          limitu czasu. W 2027 nową trasą przez sam środek Puszczy, z Pyzdr do Stawiszyna.
        </p>
        <div className="hero__actions">
          <a className="btn btn-primary" href={FB_EVENT} target="_blank" rel="noopener noreferrer">
            <LuFacebook aria-hidden="true" /> Dołącz do wydarzenia
          </a>
          <Link className="btn btn-ghost" to="#informacje-o-biegu">
            Zobacz więcej <LuArrowDown aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ul className="hero__facts">
        {facts.map(({ icon: Icon, label, value }) => (
          <li key={label}>
            <Icon aria-hidden="true" />
            <span>
              <small>{label}</small>
              {value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WelcomeSection;
