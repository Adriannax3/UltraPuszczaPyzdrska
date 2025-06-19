import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Build from '../pages/Build';
import MainLayout from '../components/Layout/MainLayout';
import Index from '../pages/Index';
import WelcomeSection from '../pages/WelcomeSection';
import Blog from '../pages/Blog';
import BlogPost from '../components/BlogPost';
import NotFound from '../pages/NotFound';

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRouter;
