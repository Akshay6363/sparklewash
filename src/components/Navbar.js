import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <nav style={{
        ...s.nav,
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'white',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : '0 1px 0 #e2e8f0',
      }}>
        <Link to="/" style={s.logo}>
          <div style={s.logoIcon}>✦</div>
          <span>Sparkle<strong>Wash</strong></span>
        </Link>

        <ul style={s.links}>
          {navLinks.map(l => (
            <li key={l.path}>
              <Link to={l.path} style={{
                ...s.link,
                color: location.pathname === l.path ? '#1a6bff' : '#4a5a72',
                fontWeight: location.pathname === l.path ? 700 : 500,
              }}>
                {l.label}
                {location.pathname === l.path && <span style={s.activeDot} />}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/book" style={s.bookBtn}>Book Now</Link>
          </li>
        </ul>

        <button style={s.ham} onClick={() => setMenuOpen(!menuOpen)}>
          <span style={{ ...s.bar, transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <span style={{ ...s.bar, opacity: menuOpen ? 0 : 1 }} />
          <span style={{ ...s.bar, transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </nav>

      {menuOpen && (
        <div style={s.mobile}>
          {navLinks.map(l => (
            <Link key={l.path} to={l.path} style={{
              ...s.mobileLink,
              color: location.pathname === l.path ? '#1a6bff' : '#0f1c2e',
              background: location.pathname === l.path ? '#e8f0ff' : 'transparent',
            }}>{l.label}</Link>
          ))}
          <Link to="/book" style={s.mobileBook}>📅 Book Appointment</Link>
        </div>
      )}

      <style>{`
        @media(max-width:768px){ .nav-links{display:none!important} .ham-btn{display:flex!important} }
        @media(min-width:769px){ .mobile-menu{display:none!important} }
      `}</style>
    </>
  );
}

const s = {
  nav: {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    height: '68px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', padding: '0 5%',
    transition: 'box-shadow 0.3s, background 0.3s',
  },
  logo: {
    display: 'flex', alignItems: 'center', gap: '8px',
    fontSize: '1.25rem', color: '#0f1c2e', fontWeight: 600,
  },
  logoIcon: {
    width: '32px', height: '32px', borderRadius: '8px',
    background: 'linear-gradient(135deg,#1a6bff,#0047cc)',
    color: 'white', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: '0.9rem',
  },
  links: {
    display: 'flex', alignItems: 'center', gap: '0.2rem',
    listStyle: 'none', className: 'nav-links',
  },
  link: {
    padding: '8px 14px', borderRadius: '8px', fontSize: '0.9rem',
    transition: 'all 0.2s', display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: '2px', position: 'relative',
  },
  activeDot: {
    position: 'absolute', bottom: '-2px', left: '50%',
    transform: 'translateX(-50%)', width: '4px', height: '4px',
    borderRadius: '50%', background: '#1a6bff',
  },
  bookBtn: {
    marginLeft: '0.5rem', background: 'linear-gradient(135deg,#1a6bff,#0047cc)',
    color: 'white', padding: '10px 22px', borderRadius: '8px',
    fontWeight: 700, fontSize: '0.88rem', transition: 'opacity 0.2s',
    boxShadow: '0 4px 12px rgba(26,107,255,0.3)',
  },
  ham: {
    display: 'none', flexDirection: 'column', gap: '5px',
    background: 'none', border: 'none', cursor: 'pointer',
    padding: '4px', className: 'ham-btn',
  },
  bar: { width: '22px', height: '2px', background: '#0f1c2e', borderRadius: '2px', transition: 'all 0.3s', display: 'block' },
  mobile: {
    position: 'fixed', top: '68px', left: 0, right: 0, zIndex: 99,
    background: 'white', borderBottom: '1px solid #e2e8f0',
    padding: '1rem 5%', display: 'flex', flexDirection: 'column', gap: '4px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)', className: 'mobile-menu',
  },
  mobileLink: {
    padding: '12px 16px', borderRadius: '8px', fontWeight: 500,
    fontSize: '0.95rem', transition: 'all 0.2s',
  },
  mobileBook: {
    marginTop: '8px', background: 'linear-gradient(135deg,#1a6bff,#0047cc)',
    color: 'white', padding: '14px 16px', borderRadius: '8px',
    fontWeight: 700, fontSize: '0.95rem', textAlign: 'center',
  },
};
