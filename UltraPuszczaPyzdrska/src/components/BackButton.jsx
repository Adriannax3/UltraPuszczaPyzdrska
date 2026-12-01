import React from 'react';
import { Link } from 'react-router-dom';
import { LuArrowLeft } from 'react-icons/lu';

/** Link powrotu do listy wpisów (działa też, gdy ktoś wszedł na post bezpośrednio). */
const BackButton = () => (
  <Link to="/blog" className="back-link">
    <LuArrowLeft aria-hidden="true" /> Wszystkie wpisy
  </Link>
);

export default BackButton;
