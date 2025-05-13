import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Build from '../pages/Build';
import MainLayout from '../components/Layout/MainLayout';
import Index from '../pages/Index';
import WelcomeSection from '../pages/WelcomeSection';

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Index />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRouter;
