import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={s.footer}>
      <div style={s.container}>
        <div style={s.grid}>
          <div>
            <div style={s.logo}>✦ Sparkle<strong>Wash</strong></div>
            <p style={s.desc}>Bengaluru's most trusted car wash. We make your car shine inside out — every single time.</p>
            <div style={s.socials}>
              {['📷', '👍', '💬'].map((icon, i) => (
                <span key={i} style={s.socialBtn}>{icon}</span>
              ))}
            </div>
          </div>

          <div>
            <div style={s.colTitle}>Pages</div>
            {[['Home','/'],['Services','/services'],['Pricing','/pricing'],['Gallery','/gallery'],['About','/about'],['Contact','/contact']].map(([l,p]) => (
              <Link key={p} to={p} style={s.footLink}>{l}</Link>
            ))}
          </div>

          <div>
            <div style={s.colTitle}>Services</div>
            {['Express Wash','Full Detail','Deep Clean','Paint Protection','Glass Polish','Premium Wax'].map(s2 => (
              <Link key={s2} to="/services" style={s.footLink}>{s2}</Link>
            ))}
          </div>

          <div>
            <div style={s.colTitle}>Contact</div>
            <p style={s.contactLine}>📍 12, MG Road, Bengaluru</p>
            <p style={s.contactLine}>📞 +91 98765 43210</p>
            <p style={s.contactLine}>📧 hello@sparklewash.in</p>
            <p style={s.contactLine}>🕐 Mon–Sat: 7AM – 8PM</p>
            <Link to="/book" style={s.bookBtn}>Book Appointment →</Link>
          </div>
        </div>

        <div style={s.bottom}>
          <span>© {new Date().getFullYear()} SparkleWash. All rights reserved.</span>
          <span>Made with ❤️ in Bengaluru</span>
        </div>
      </div>
    </footer>
  );
}

const s = {
  footer: { background: '#0f1c2e', color: 'white', padding: '60px 5% 28px' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '3rem', marginBottom: '3rem' },
  logo: { fontSize: '1.3rem', marginBottom: '1rem', color: 'white' },
  desc: { color: '#8a9ab2', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.5rem', maxWidth: '260px' },
  socials: { display: 'flex', gap: '10px' },
  socialBtn: { width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', cursor: 'pointer' },
  colTitle: { color: 'white', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1.2rem' },
  footLink: { display: 'block', color: '#8a9ab2', fontSize: '0.88rem', marginBottom: '0.6rem', transition: 'color 0.2s' },
  contactLine: { color: '#8a9ab2', fontSize: '0.88rem', marginBottom: '0.6rem', lineHeight: 1.6 },
  bookBtn: { display: 'inline-block', marginTop: '1rem', background: 'linear-gradient(135deg,#1a6bff,#0047cc)', color: 'white', padding: '10px 18px', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem' },
  bottom: { borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', color: '#4a5a72', fontSize: '0.82rem' },
};
