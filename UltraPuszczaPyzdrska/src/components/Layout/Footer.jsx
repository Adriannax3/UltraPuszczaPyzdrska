import React from 'react';
import { Link } from 'react-router-dom';
import { LuFacebook, LuInstagram } from 'react-icons/lu';

const FooterSection = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="site-footer__top">
        <div>
          <span className="display site-footer__brand">Ultra Puszcza Pyzdrska</span>
          <p className="site-footer__tagline">
            Nie liczy się czas, liczy się, że jesteś. Do zobaczenia 31 lipca 2027 w Pyzdrach.
          </p>
        </div>

        <nav aria-label="Na stronie">
          <h3>Na stronie</h3>
          <ul>
            <li><Link to="/#informacje-o-biegu">O biegu</Link></li>
            <li><Link to="/#mapa-biegu">Mapa</Link></li>
            <li><Link to="/#organizator">Organizator</Link></li>
            <li><Link to="/blog">Blog</Link></li>
          </ul>
        </nav>

        <div>
          <h3>Bądź na bieżąco</h3>
          <ul>
            <li>
              <a href="https://www.facebook.com/events/1064893433045718" target="_blank" rel="noopener noreferrer">
                <LuFacebook aria-hidden="true" /> Wydarzenie na Facebooku
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/running_farmer_/" target="_blank" rel="noopener noreferrer">
                <LuInstagram aria-hidden="true" /> Running Farmer
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        © {new Date().getFullYear()} Ultra Puszcza Pyzdrska. Wszelkie prawa zastrzeżone.
      </div>
    </div>
  </footer>
);

export default FooterSection;
