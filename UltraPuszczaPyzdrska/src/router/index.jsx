import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import Index from '../pages/Index';

// Podstrony ładowane na żądanie – nie obciążają strony głównej
const Blog = lazy(() => import('../pages/Blog'));
const BlogPost = lazy(() => import('../components/BlogPost'));
const NotFound = lazy(() => import('../pages/NotFound'));

const page = (el) => <Suspense fallback={null}>{el}</Suspense>;

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/blog" element={page(<Blog />)} />
          <Route path="/blog/:slug" element={page(<BlogPost />)} />
          <Route path="*" element={page(<NotFound />)} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRouter;
