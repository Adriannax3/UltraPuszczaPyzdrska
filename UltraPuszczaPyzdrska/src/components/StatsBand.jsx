import React from 'react';

const RACE_DAY = new Date('2027-07-31T05:00:00+02:00');

const daysLeft = () => Math.max(0, Math.ceil((RACE_DAY - new Date()) / 86400000));

/** Ciemny pasek z odliczaniem i liczbami. */
const StatsBand = () => {
  const days = daysLeft();
  const stats = [
    { value: days, label: days === 1 ? 'dzień do startu' : 'dni do startu' },
    { value: 'III', label: 'edycja biegu' },
    { value: '0 zł', label: 'wpisowego' },
    { value: '1 km – ∞', label: 'biegniesz ile chcesz' },
  ];

  return (
    <section className="stats-band on-dark" aria-label="Bieg w liczbach">
      <ul className="container stats-band__list">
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
