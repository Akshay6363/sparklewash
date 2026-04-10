import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { icon: '⚡', title: 'Fast Service', desc: 'Most washes done in under 30 minutes. We respect your time.' },
  { icon: '🌿', title: 'Eco-Friendly', desc: 'Biodegradable products. Less water, zero compromise on shine.' },
  { icon: '🔒', title: 'Fully Insured', desc: 'Your vehicle is covered from arrival to departure. No worries.' },
  { icon: '⭐', title: '5-Star Rated', desc: '2,000+ happy customers and counting. See what they say.' },
];

const services = [
  { icon: '💧', name: 'Express Wash', time: '15 min', price: '₹299', color: '#dbeafe' },
  { icon: '✨', name: 'Full Detail', time: '90 min', price: '₹799', color: '#dcfce7' },
  { icon: '🔥', name: 'Deep Clean', time: '3 hrs', price: '₹1499', color: '#fef9c3' },
  { icon: '🛡️', name: 'Paint Protection', time: '2 hrs', price: '₹1999', color: '#fce7f3' },
];

const testimonials = [
  { name: 'Rahul M.', car: 'BMW 3 Series', text: 'Absolutely spotless. The team is professional and careful. My car has never looked this good!', stars: 5 },
  { name: 'Priya S.', car: 'Toyota Fortuner', text: 'Booked online, was in and out in 20 minutes. The express wash is worth every rupee.', stars: 5 },
  { name: 'Arjun K.', car: 'Honda City', text: "Best car wash in Bengaluru hands down. I've tried them all. SparkleWash wins every time.", stars: 5 },
];

export default function Home() {
  return (
    <div style={{ paddingTop: '68px' }}>

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBg} />
        <div style={s.heroContent}>
          <div style={s.heroBadge}>🏆 #1 Car Wash in Bengaluru</div>
          <h1 style={s.heroH1}>Your Car Deserves<br /><span style={s.heroBlue}>a Perfect Shine</span></h1>
          <p style={s.heroSub}>Professional car wash & detailing services. Walk in or book online — we'll make your car look brand new.</p>
          <div style={s.heroActions}>
            <Link to="/book" style={s.heroPrimary}>📅 Book Appointment</Link>
            <Link to="/services" style={s.heroSecondary}>View Services →</Link>
          </div>
          <div style={s.heroStats}>
            {[['10,000+','Cars Washed'],['4.9 ★','Average Rating'],['15+','Years Experience'],['30 min','Avg. Wait Time']].map(([n,l]) => (
              <div key={l} style={s.stat}>
                <strong style={s.statNum}>{n}</strong>
                <span style={s.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={s.heroVisual}>
          <div style={s.heroCard}>
            <div style={s.heroCardInner}>
              <div style={s.carEmoji}>🚗</div>
              <div style={s.sparkles}>
                {['✦','✦','✦','✦','✦','✦'].map((x,i) => (
                  <span key={i} style={{ ...s.sparkle, top: `${10+i*12}%`, left: `${5+i*15}%`, animationDelay: `${i*0.3}s`, fontSize: `${0.6+i*0.1}rem` }}>{x}</span>
                ))}
              </div>
              <div style={s.heroCardLabel}>✅ Your car is ready!</div>
              <div style={s.heroCardSub}>Wash completed • Spotless finish</div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <span style={s.tag}>Why Choose Us</span>
            <h2 style={s.h2}>We go beyond just <span style={s.blue}>washing</span></h2>
          </div>
          <div style={s.featGrid}>
            {features.map((f,i) => (
              <div key={i} style={s.featCard}>
                <div style={s.featIcon}>{f.icon}</div>
                <h3 style={s.featTitle}>{f.title}</h3>
                <p style={s.featDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section style={{ ...s.section, background: '#f7f9fc' }}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <span style={s.tag}>Our Services</span>
            <h2 style={s.h2}>Pick the right <span style={s.blue}>service</span> for your car</h2>
          </div>
          <div style={s.servGrid}>
            {services.map((sv,i) => (
              <div key={i} style={{ ...s.servCard, background: sv.color }}>
                <div style={s.servIcon}>{sv.icon}</div>
                <h3 style={s.servName}>{sv.name}</h3>
                <div style={s.servMeta}>
                  <span>⏱ {sv.time}</span>
                  <strong style={s.servPrice}>{sv.price}</strong>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/services" style={s.outlineBtn}>See All Services →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <span style={s.tag}>Customer Reviews</span>
            <h2 style={s.h2}>What our customers <span style={s.blue}>say</span></h2>
          </div>
          <div style={s.testiGrid}>
            {testimonials.map((t,i) => (
              <div key={i} style={s.testiCard}>
                <div style={s.stars}>{'⭐'.repeat(t.stars)}</div>
                <p style={s.testiText}>"{t.text}"</p>
                <div style={s.testiAuthor}>
                  <div style={s.avatar}>{t.name[0]}</div>
                  <div>
                    <div style={s.authorName}>{t.name}</div>
                    <div style={s.authorCar}>{t.car}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={s.ctaBanner}>
        <div style={s.container}>
          <div style={s.ctaInner}>
            <div>
              <h2 style={s.ctaH2}>Ready for a spotless car?</h2>
              <p style={s.ctaSub}>Book your appointment in 2 minutes. No waiting, no hassle.</p>
            </div>
            <Link to="/book" style={s.ctaBtn}>Book Now — It's Free →</Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes twinkle { 0%,100%{opacity:0.2;transform:scale(0.8)} 50%{opacity:1;transform:scale(1.2)} }
      `}</style>
    </div>
  );
}

const s = {
  hero: { minHeight: '92vh', display: 'flex', alignItems: 'center', padding: '4rem 5%', position: 'relative', overflow: 'hidden', gap: '4rem', flexWrap: 'wrap' },
  heroBg: { position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 50%, #e8f0ff 0%, white 60%)', zIndex: 0 },
  heroContent: { position: 'relative', zIndex: 1, flex: '1', minWidth: '300px' },
  heroBadge: { display: 'inline-block', background: '#fff3e0', border: '1px solid #ffcc80', borderRadius: '100px', padding: '6px 16px', fontSize: '0.82rem', fontWeight: 700, color: '#e65100', marginBottom: '1.5rem' },
  heroH1: { fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.4rem,5vw,3.8rem)', lineHeight: 1.15, color: '#0f1c2e', marginBottom: '1.2rem' },
  heroBlue: { color: '#1a6bff' },
  heroSub: { fontSize: '1.05rem', color: '#4a5a72', lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: '480px' },
  heroActions: { display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' },
  heroPrimary: { background: 'linear-gradient(135deg,#1a6bff,#0047cc)', color: 'white', padding: '14px 28px', borderRadius: '10px', fontWeight: 700, fontSize: '1rem', boxShadow: '0 6px 20px rgba(26,107,255,0.3)' },
  heroSecondary: { background: 'white', color: '#1a6bff', padding: '14px 28px', borderRadius: '10px', fontWeight: 700, fontSize: '1rem', border: '2px solid #1a6bff' },
  heroStats: { display: 'flex', gap: '2rem', flexWrap: 'wrap' },
  stat: { display: 'flex', flexDirection: 'column', gap: '2px' },
  statNum: { fontSize: '1.5rem', color: '#0f1c2e', fontFamily: "'Playfair Display',serif" },
  statLabel: { fontSize: '0.78rem', color: '#8a9ab2', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 500 },
  heroVisual: { position: 'relative', zIndex: 1, flex: '1', minWidth: '280px', display: 'flex', justifyContent: 'center' },
  heroCard: { background: 'white', borderRadius: '24px', padding: '3rem 2.5rem', boxShadow: '0 20px 60px rgba(26,107,255,0.15)', textAlign: 'center', position: 'relative', overflow: 'hidden', minWidth: '260px' },
  heroCardInner: { position: 'relative' },
  carEmoji: { fontSize: '5rem', display: 'block', marginBottom: '1rem', animation: 'float 3s ease-in-out infinite' },
  sparkles: { position: 'absolute', inset: 0, pointerEvents: 'none' },
  sparkle: { position: 'absolute', color: '#1a6bff', animation: 'twinkle 2s ease-in-out infinite' },
  heroCardLabel: { fontWeight: 700, fontSize: '1.1rem', color: '#0f1c2e', marginBottom: '0.3rem' },
  heroCardSub: { color: '#8a9ab2', fontSize: '0.85rem' },
  section: { padding: '80px 5%' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  sectionHead: { textAlign: 'center', marginBottom: '3rem' },
  tag: { display: 'inline-block', background: '#e8f0ff', color: '#1a6bff', borderRadius: '100px', padding: '5px 16px', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.8rem' },
  h2: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', color: '#0f1c2e' },
  blue: { color: '#1a6bff' },
  featGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: '1.5rem' },
  featCard: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '2rem', transition: 'box-shadow 0.2s, transform 0.2s' },
  featIcon: { fontSize: '2rem', marginBottom: '1rem' },
  featTitle: { fontSize: '1.05rem', fontWeight: 700, color: '#0f1c2e', marginBottom: '0.5rem' },
  featDesc: { color: '#4a5a72', fontSize: '0.9rem', lineHeight: 1.65 },
  servGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.2rem' },
  servCard: { borderRadius: '16px', padding: '2rem', transition: 'transform 0.2s' },
  servIcon: { fontSize: '2.5rem', marginBottom: '1rem' },
  servName: { fontSize: '1.1rem', fontWeight: 700, color: '#0f1c2e', marginBottom: '0.8rem' },
  servMeta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.88rem', color: '#4a5a72' },
  servPrice: { color: '#0f1c2e', fontSize: '1.1rem' },
  outlineBtn: { display: 'inline-block', border: '2px solid #1a6bff', color: '#1a6bff', padding: '12px 28px', borderRadius: '10px', fontWeight: 700, fontSize: '0.95rem' },
  testiGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem' },
  testiCard: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '2rem' },
  stars: { fontSize: '1rem', marginBottom: '1rem' },
  testiText: { color: '#4a5a72', fontSize: '0.92rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1.5rem' },
  testiAuthor: { display: 'flex', gap: '12px', alignItems: 'center' },
  avatar: { width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg,#1a6bff,#0047cc)', color: 'white', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 },
  authorName: { fontWeight: 700, fontSize: '0.9rem', color: '#0f1c2e' },
  authorCar: { fontSize: '0.78rem', color: '#8a9ab2' },
  ctaBanner: { background: 'linear-gradient(135deg,#1a6bff,#0047cc)', padding: '60px 5%' },
  ctaInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' },
  ctaH2: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: 'white', marginBottom: '0.5rem' },
  ctaSub: { color: 'rgba(255,255,255,0.75)', fontSize: '1rem' },
  ctaBtn: { background: 'white', color: '#1a6bff', padding: '16px 32px', borderRadius: '10px', fontWeight: 800, fontSize: '1rem', whiteSpace: 'nowrap', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' },
};
