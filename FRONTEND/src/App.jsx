import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { DarkModeProvider, useDarkMode } from './context/DarkModeContext';
import ProtectedRoute from './components/ProtectedRoute';
import GlobalAuthGuard from './components/GlobalAuthGuard';
import { AnimatePresence } from 'framer-motion';

// Lazy-loaded pages
const Home        = lazy(() => import('./pages/Home'));
const Products    = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart        = lazy(() => import('./pages/Cart'));
const Success     = lazy(() => import('./pages/Success'));
const Cancel      = lazy(() => import('./pages/Cancel'));
const Contact     = lazy(() => import('./pages/Contact'));
const Admin       = lazy(() => import('./pages/Admin'));
const Login       = lazy(() => import('./pages/Login'));

// Fallback spinner
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen" style={{ background: 'var(--bg)' }}>
    <div style={{ width: 36, height: 36, border: '3px solid var(--border)', borderTop: '3px solid var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/"             element={<Home />} />
          <Route path="/products"     element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart"         element={<Cart />} />
          <Route path="/contact"      element={<Contact />} />
          <Route path="/success"      element={<Success />} />
          <Route path="/cancel"       element={<Cancel />} />
          <Route
            path="/admin"
            element={<ProtectedRoute><Admin /></ProtectedRoute>}
          />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

// Inner wrapper that can read dark mode context
const AppShell = () => {
  const { isDark } = useDarkMode();
  return (
    <div className={isDark ? 'dark' : ''}>
      <Router>
        <Routes>
          <Route path="/login" element={<Suspense fallback={<PageLoader />}><Login /></Suspense>} />
          <Route
            path="/*"
            element={
              <GlobalAuthGuard>
                <div className="bg-site min-h-screen text-site transition-colors duration-300">
                  <Navbar />
                  <AnimatedRoutes />
                  <Footer />
                </div>
              </GlobalAuthGuard>
            }
          />
        </Routes>
      </Router>
    </div>
  );
};

function App() {
  return (
    <DarkModeProvider>
      <AuthProvider>
        <CartProvider>
          <AppShell />
        </CartProvider>
      </AuthProvider>
    </DarkModeProvider>
  );
}

export default App;
