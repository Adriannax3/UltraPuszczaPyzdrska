// Lekki punkt wejścia.
// Najpierw przeglądarka rysuje statyczny pierwszy ekran z index.html (#app-shell),
// a aplikację uruchamiamy dopiero, gdy tło tego ekranu zostanie faktycznie narysowane
// (zgłoszone jako Largest Contentful Paint). Dzięki temu pobieranie i uruchamianie dużego kodu
// aplikacji nie konkuruje z obrazkiem pierwszego ekranu – pomiary pokazały, że to szybsze
// niż pobieranie JS równolegle.
const start = () => import('./bootstrap.jsx');

const hero = document.querySelector('#app-shell .shell-hero');
const lcpSupported =
  'PerformanceObserver' in window &&
  PerformanceObserver.supportedEntryTypes?.includes('largest-contentful-paint');

if (!hero || !lcpSupported) {
  start();
} else {
  let started = false;
  const observer = new PerformanceObserver((list) => {
    if (list.getEntries().some((entry) => entry.element === hero)) go();
  });
  const go = () => {
    if (started) return;
    started = true;
    observer.disconnect();
    start();
  };
  observer.observe({ type: 'largest-contentful-paint', buffered: true });
  // Zabezpieczenie, np. gdy karta jest w tle albo obraz się nie wczyta.
  setTimeout(go, 2500);
}
