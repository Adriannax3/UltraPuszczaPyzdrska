import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

if (typeof global === 'undefined') {
  window.global = window;
}

// Usuwa statyczny pierwszy ekran z index.html (#app-shell), gdy React narysuje już stronę pod nim.
const RemoveAppShell = () => {
  useEffect(() => {
    // Efekt uruchamia się po zatwierdzeniu DOM przez Reacta – strona jest już pod warstwą.
    document.getElementById('app-shell')?.remove();
  }, []);
  return null;
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <RemoveAppShell />
  </StrictMode>,
)
