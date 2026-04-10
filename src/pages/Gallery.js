import React, { useState } from 'react';

const categories = ['All', 'Exterior', 'Interior', 'Before & After', 'Detailing'];

const photos = [
  { emoji: '🚗', label: 'Honda City — After Express Wash', cat: 'Exterior', bg: '#dbeafe', size: 'large' },
  { emoji: '✨', label: 'BMW Interior Detail', cat: 'Interior', bg: '#dcfce7', size: 'small' },
  { emoji: '🔄', label: 'Before & After — Sedan', cat: 'Before & After', bg: '#fef9c3', size: 'small' },
  { emoji: '🛡️', label: 'Ceramic Coating Application', cat: 'Detailing', bg: '#fce7f3', size: 'small' },
  { emoji: '🪟', label: 'Glass Polish Result', cat: 'Exterior', bg: '#ede9fe', size: 'small' },
  { emoji: '🏎️', label: 'Sports Car Full Detail', cat: 'Exterior', bg: '#ffedd5', size: 'large' },
  { emoji: '🧽', label: 'Deep Interior Clean', cat: 'Interior', bg: '#f0fdf4', size: 'small' },
  { emoji: '💧', label: 'Foam Wash Close-up', cat: 'Exterior', bg: '#e0f2fe', size: 'small' },
  { emoji: '🔥', label: 'Before: Muddy SUV', cat: 'Before & After', bg: '#fef3c7', size: 'small' },
  { emoji: '🌟', label: 'After: Same SUV Gleaming', cat: 'Before & After', bg: '#dcfce7', size: 'large' },
  { emoji: '🪑', label: 'Leather Seat Conditioning', cat: 'Interior', bg: '#fce7f3', size: 'small' },
  { emoji: '⚙️', label: 'Engine Bay Clean', cat: 'Detailing', bg: '#f1f5f9', size: 'small' },
];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = active === 'All' ? photos : photos.filter(p => p.cat === active);

  return (
    <div style={{ paddingTop: '68px' }}>
      <div style={s.pageHero}>
        <span style={s.tag}>Our Work</span>
        <h1 style={s.pageH1}>The <span style={s.blue}>proof</span> is in the shine</h1>
        <p style={s.pageSub}>Real results from real customers. Every photo is from our wash bay.</p>
      </div>

      <section style={s.section}>
        <div style={s.container}>
          <div style={s.filters}>
            {categories.map(c => (
              <button key={c} onClick={() => setActive(c)} style={{ ...s.filter, background: active === c ? '#1a6bff' : 'white', color: active === c ? 'white' : '#4a5a72', border: active === c ? '2px solid #1a6bff' : '2px solid #e2e8f0' }}>
                {c}
              </button>
            ))}
          </div>

          <div style={s.masonryGrid}>
            {filtered.map((p, i) => (
              <div key={i} onClick={() => setSelected(p)} style={{ ...s.photoCard, background: p.bg, gridColumn: p.size === 'large' ? 'span 2' : 'span 1', cursor: 'pointer' }}>
                <div style={s.photoInner}>
                  <span style={{ fontSize: p.size === 'large' ? '5rem' : '3.5rem' }}>{p.emoji}</span>
                  <div style={s.photoOverlay}>
                    <span style={s.catBadge}>{p.cat}</span>
                    <p style={s.photoLabel}>{p.label}</p>
                    <span style={s.viewBtn}>🔍 View</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div style={s.lightbox} onClick={() => setSelected(null)}>
          <div style={s.lightboxCard} onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} style={s.closeBtn}>✕</button>
            <div style={{ ...s.lightboxImg, background: selected.bg }}>
              <span style={{ fontSize: '8rem' }}>{selected.emoji}</span>
            </div>
            <div style={s.lightboxInfo}>
              <span style={s.catBadge}>{selected.cat}</span>
              <h3 style={s.lightboxTitle}>{selected.label}</h3>
              <p style={s.lightboxDesc}>This is an example of our professional {selected.cat.toLowerCase()} work. Our technicians use premium products to achieve results like these every single day.</p>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section style={s.ctaBanner}>
        <div style={s.container}>
          <div style={s.ctaInner}>
            <div>
              <h2 style={s.ctaH2}>Your car could look like this</h2>
              <p style={s.ctaSub}>Book now and see the SparkleWash difference.</p>
            </div>
            <a href="/book" style={s.ctaBtn}>Book a Wash →</a>
          </div>
        </div>
      </section>
    </div>
  );
}

const s = {
  pageHero: { background: 'linear-gradient(135deg,#f7f9fc,#e8f0ff)', padding: '60px 5% 50px', textAlign: 'center' },
  tag: { display: 'inline-block', background: '#e8f0ff', color: '#1a6bff', borderRadius: '100px', padding: '5px 16px', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.8rem' },
  pageH1: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2rem,4vw,3rem)', color: '#0f1c2e', marginBottom: '1rem' },
  blue: { color: '#1a6bff' },
  pageSub: { color: '#4a5a72', fontSize: '1rem', lineHeight: 1.7 },
  section: { padding: '60px 5%' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  filters: { display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem', justifyContent: 'center' },
  filter: { padding: '9px 22px', borderRadius: '100px', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'Plus Jakarta Sans',sans-serif" },
  masonryGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' },
  photoCard: { borderRadius: '16px', overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s', minHeight: '200px' },
  photoInner: { padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', minHeight: '200px', position: 'relative' },
  photoOverlay: { display: 'flex', flexDirection: 'column', gap: '4px' },
  catBadge: { display: 'inline-block', background: 'rgba(255,255,255,0.8)', color: '#0f1c2e', borderRadius: '100px', padding: '3px 10px', fontSize: '0.7rem', fontWeight: 700, width: 'fit-content' },
  photoLabel: { color: '#0f1c2e', fontWeight: 700, fontSize: '0.88rem', marginTop: '4px' },
  viewBtn: { color: '#1a6bff', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' },
  lightbox: { position: 'fixed', inset: 0, background: 'rgba(15,28,46,0.85)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' },
  lightboxCard: { background: 'white', borderRadius: '20px', overflow: 'hidden', maxWidth: '500px', width: '100%', position: 'relative' },
  closeBtn: { position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.1)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 700, zIndex: 1 },
  lightboxImg: { padding: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '220px' },
  lightboxInfo: { padding: '1.5rem 2rem 2rem' },
  lightboxTitle: { fontFamily: "'Playfair Display',serif", fontSize: '1.3rem', color: '#0f1c2e', margin: '0.5rem 0 0.8rem' },
  lightboxDesc: { color: '#4a5a72', fontSize: '0.9rem', lineHeight: 1.65 },
  ctaBanner: { background: 'linear-gradient(135deg,#1a6bff,#0047cc)', padding: '60px 5%' },
  ctaInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' },
  ctaH2: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: 'white', marginBottom: '0.5rem' },
  ctaSub: { color: 'rgba(255,255,255,0.75)', fontSize: '1rem' },
  ctaBtn: { background: 'white', color: '#1a6bff', padding: '14px 28px', borderRadius: '10px', fontWeight: 800, fontSize: '0.95rem', whiteSpace: 'nowrap' },
};
