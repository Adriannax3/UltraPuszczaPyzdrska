import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Build from '../pages/Build';
import MainLayout from '../components/Layout/MainLayout';

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Build />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRouter;
