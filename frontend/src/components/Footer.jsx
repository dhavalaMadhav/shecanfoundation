import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

const Footer = ({ setCurrentPage }) => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success(`Newsletter subscription confirmed for: ${email}`, {
      icon: '✉️',
      style: {
        background: 'var(--bg-card)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-sm)'
      }
    });
    setEmail('');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.location.hash = `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        paddingTop: '120px',
        paddingBottom: '60px',
        color: 'var(--text-secondary)',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div className="max-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '48px',
            marginBottom: '80px'
          }}
        >
          {/* BRAND COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '16px',
                color: '#FFFFFF',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                margin: 0
              }}
            >
              SHE CAN
            </h3>
            <p style={{ lineHeight: 1.6, fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
              Bridging the employment gender gap through technical engineering bootcamps, executive training, and early scientific education pipelines.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <a href="#" aria-label="Facebook" className="social-icon"><Facebook size={14} /></a>
              <a href="#" aria-label="Twitter" className="social-icon"><Twitter size={14} /></a>
              <a href="#" aria-label="Instagram" className="social-icon"><Instagram size={14} /></a>
              <a href="#" aria-label="Linkedin" className="social-icon"><Linkedin size={14} /></a>
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: '#FFFFFF', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '20px' }}>
              Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
              <li>
                <button onClick={() => handleNavigate('home')} className="footer-link">Overview</button>
              </li>
              <li>
                <button onClick={() => handleNavigate('about')} className="footer-link">Our Story</button>
              </li>
              <li>
                <button onClick={() => handleNavigate('programs')} className="footer-link">Initiatives</button>
              </li>
              <li>
                <button onClick={() => handleNavigate('contact')} className="footer-link">Register</button>
              </li>
            </ul>
          </div>

          {/* OFFICE PARTNERS */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: '#FFFFFF', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '20px' }}>
              Coordinates
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0, fontSize: '13px' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <MapPin size={14} style={{ color: '#FFFFFF', marginTop: '2px', flexShrink: 0 }} />
                <span>12, Empowerment Boulevard, Tech District, India</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                <span>+91 98765 43210</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                <span>info@shecanfoundation.org</span>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: '#FFFFFF', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '20px' }}>
              Updates
            </h4>
            <p style={{ fontSize: '13px', lineHeight: 1.5, marginBottom: '16px', margin: 0 }}>
              Keep up with upcoming bootcamp schedules and volunteer recruitments.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-glass"
                style={{ padding: '0 12px', fontSize: '13px', height: '40px', width: '100%' }}
              />
              <button type="submit" className="btn-glass-primary" style={{ height: '40px', borderRadius: 'var(--radius-sm)' }}>
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* COPYRIGHT PANEL */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '12px',
            color: 'var(--text-muted)'
          }}
        >
          <p>&copy; {new Date().getFullYear()} She Can Foundation. Built for scale.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Formulated with <Heart size={10} style={{ color: '#FFFFFF', fill: '#FFFFFF' }} /> for the She Can Platform.
          </p>
          <button
            onClick={() => handleNavigate('admin-login')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '12px',
              padding: 0
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = '#FFFFFF')}
            onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            Administrator Console
          </button>
        </div>
      </div>

      <style>{`
        .social-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: var(--radius-sm);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        .social-icon:hover {
          border-color: #FFFFFF;
          color: #FFFFFF;
          background: var(--bg-elevated);
        }
        .footer-link {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 13px;
          cursor: pointer;
          padding: 0;
          text-align: left;
          transition: color var(--transition-fast);
        }
        .footer-link:hover {
          color: #FFFFFF;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
