import React, { useState, useEffect } from 'react';
import { ShieldAlert, LogOut } from 'lucide-react';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll triggers for blur dividers
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync session state on routing updates
  useEffect(() => {
    const token = localStorage.getItem('shecan-admin-token');
    setIsAdmin(!!token);
  }, [currentPage]);

  const handleLogout = () => {
    localStorage.removeItem('shecan-admin-token');
    setIsAdmin(false);
    setCurrentPage('home');
    window.location.hash = '#home';
  };

  const navLinks = [
    { id: 'home', label: 'Overview' },
    { id: 'about', label: 'Foundation' },
    { id: 'programs', label: 'Initiatives' },
    { id: 'contact', label: 'Volunteer' }
  ];

  const handleNavigate = (id) => {
    setCurrentPage(id);
    window.location.hash = `#${id}`;
  };

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: isScrolled ? '#050505' : 'transparent',
        borderBottom: isScrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
        paddingTop: '16px',
        paddingBottom: '16px',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div className="max-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* BRAND LOGO */}
        <div
          onClick={() => handleNavigate('home')}
          style={{
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            fontFamily: 'var(--font-sans)',
            fontSize: '16px',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#FFFFFF'
          }}
        >
          <span>SHE CAN</span>
        </div>

        {/* CENTER LINKS (Collapses on small viewports via CSS helper styles) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }} className="nav-links-container">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavigate(link.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: currentPage === link.id ? '#FFFFFF' : 'var(--text-secondary)',
                fontSize: '13.5px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'color var(--transition-fast)',
                position: 'relative',
                padding: '6px 0'
              }}
              onMouseOver={(e) => currentPage !== link.id && (e.currentTarget.style.color = '#FFFFFF')}
              onMouseOut={(e) => currentPage !== link.id && (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              {link.label}
              {currentPage === link.id && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '1px',
                    background: '#FFFFFF'
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* ALWAYS VISIBLE SIGN IN TRIGGERS (Right Column Alignment) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {isAdmin ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                className="btn-glass"
                style={{ padding: '0 16px', fontSize: '12px', height: '36px', borderRadius: 'var(--radius-sm)' }}
                onClick={() => handleNavigate('admin-dashboard')}
              >
                <ShieldAlert size={13} style={{ marginRight: '4px' }} /> Dashboard
              </button>
              <button
                style={{
                  background: 'transparent',
                  border: '1px solid #ef4444',
                  color: '#ef4444',
                  padding: '0 10px',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '36px'
                }}
                onClick={handleLogout}
                aria-label="Logout session"
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <button
              className="btn-glass"
              style={{ 
                padding: '0 16px', 
                fontSize: '12px', 
                height: '36px', 
                borderRadius: 'var(--radius-sm)',
                borderColor: '#FFFFFF',
                background: 'rgba(255,255,255,0.02)'
              }}
              onClick={() => handleNavigate('admin-login')}
            >
              Portal Sign In
            </button>
          )}
        </div>

      </div>

      <style>{`
        /* Hide navbar navigation links on mobile/tablet formats to prevent compression */
        @media (max-width: 768px) {
          .nav-links-container {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
