import React from 'react';

// Dzień biegu (czas polski). Po zapowiedzi kolejnej edycji wystarczy zmienić tę datę i numer edycji.
const RACE_DATE = '2027-07-31';
const EDITION = 'III';

// Data „dzisiaj” w strefie Europe/Warsaw w formacie RRRR-MM-DD – niezależnie od strefy odwiedzającego.
const todayInPoland = (now) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Warsaw',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);

const daysBetween = (from, to) => {
  const toUtc = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((toUtc(to) - toUtc(from)) / 86400000);
};

const daysLabel = (n) => {
  if (n === 1) return 'dzień do startu';
  return 'dni do startu';
};

/**
 * Kafelki paska w zależności od daty:
 * przed biegiem – odliczanie, w dniu biegu – „Dziś startujemy!”, po biegu – bez odliczania.
 */
export const getStats = (now = new Date()) => {
  const days = daysBetween(todayInPoland(now), RACE_DATE);
  const rest = [
    { value: '0 zł', label: 'wpisowego' },
    { value: '1 km – ∞', label: 'biegniesz ile chcesz' },
  ];

  if (days > 0) {
    return [{ value: days, label: daysLabel(days) }, { value: EDITION, label: 'edycja biegu' }, ...rest];
  }
  if (days === 0) {
    return [{ value: 'Dziś', label: 'startujemy!' }, { value: EDITION, label: 'edycja biegu' }, ...rest];
  }
  return [{ value: EDITION, label: 'edycja za nami' }, ...rest];
};

/** Ciemny pasek z odliczaniem i liczbami. */
const StatsBand = () => {
  const stats = getStats();

  return (
    <section className="stats-band on-dark" aria-label="Bieg w liczbach">
      <ul className="container stats-band__list" style={{ '--stats-count': stats.length }}>
        {stats.map(({ value, label }) => (
          <li key={label}>
            <span className="display stats-band__value">{value}</span>
            <span className="stats-band__label">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default StatsBand;
