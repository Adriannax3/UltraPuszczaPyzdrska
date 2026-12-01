import React from 'react';
import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import edition2 from '/blog_images/2-edycja-ultra-puszcza-bieg-3.webp';
import edition1 from '/1-edycja-ultra-puszcza-bieg-6.jpeg';

const editions = [
  { to: '/blog/ii-edycja-biegu', img: edition2, label: 'II edycja', year: '2026' },
  { to: '/blog/i-edycja-biegu', img: edition1, label: 'I edycja', year: '2025' },
];

/** Karty z galeriami poprzednich edycji. */
const Editions = () => (
  <section className="section on-dark">
    <div className="container">
      <div className="editions__head">
        <div>
          <span className="eyebrow">Dwie edycje za nami</span>
          <h2 className="display editions__title">Tak było dookoła Puszczy</h2>
        </div>
        <p className="lead editions__lead">
          Dwa razy obiegliśmy Puszczę Pyzdrską dookoła – emocje, piach, las i kilometry zapisane w
          nogach oraz sercach uczestników.
        </p>
      </div>

      <div className="editions__grid">
        {editions.map(({ to, img, label, year }) => (
          <Link key={to} to={to} className="edition-card zoom">
            <img src={img} alt={`Ultra Puszcza – ${label}`} loading="lazy" />
            <span className="edition-card__overlay">
              <span className="edition-card__year">{year}</span>
              <span className="display edition-card__label">{label}</span>
              <span className="edition-card__cta">
                Zobacz galerię <LuArrowRight aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Editions;
