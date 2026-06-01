import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  // Hash-based routing state engine
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    const allowed = ['home', 'about', 'programs', 'contact', 'admin-login', 'admin-dashboard'];
    return allowed.includes(hash) ? hash : 'home';
  });

  // Track hash-changes on window (handles back/forward browser navigation)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const allowed = ['home', 'about', 'programs', 'contact', 'admin-login', 'admin-dashboard'];
      
      if (allowed.includes(hash)) {
        setCurrentPage(hash);
      } else {
        // Fallback
        setCurrentPage('home');
        window.location.hash = '#home';
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', handleHashChange);
    
    // Inception routing sync
    if (!window.location.hash) {
      window.location.hash = '#home';
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Conditional renderer for view pages
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'programs':
        return <Programs setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <Contact />;
      case 'admin-login':
        return <AdminLogin setCurrentPage={setCurrentPage} />;
      case 'admin-dashboard':
        return <AdminDashboard setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  // Hide standard footer inside the dashboard console view for clean UI aesthetics
  const showFooter = currentPage !== 'admin-dashboard';

  return (
    <ThemeProvider>
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          minHeight: '100vh',
          position: 'relative'
        }}
      >
        {/* Sticky Sticky Navbar */}
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

        {/* Dynamic Body Content */}
        <main style={{ flex: 1 }}>
          {renderPage()}
        </main>

        {/* Global Footer (Excluding Admin Console) */}
        {showFooter && <Footer setCurrentPage={setCurrentPage} />}

        {/* Toast Notify Portal */}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--glass-bg)',
              color: 'var(--text-primary)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--glass-border)',
              borderRadius: 'var(--radius-md)',
              fontFamily: 'var(--font-sans)',
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)'
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#ffffff'
              }
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff'
              }
            }
          }}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;
