import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const allServices = [
  { icon: '💧', name: 'Express Wash', time: '15 min', price: '₹299', cat: 'basic', color: '#dbeafe', desc: 'Quick exterior rinse and dry. Removes dust, light dirt, and grime. Perfect for daily upkeep.', includes: ['Exterior rinse', 'Wheel cleaning', 'Window wipe', 'Air freshener', 'Hand dry'] },
  { icon: '✨', name: 'Full Detail', time: '90 min', price: '₹799', cat: 'premium', color: '#dcfce7', desc: 'Complete interior and exterior treatment. Our most popular package for thorough car care.', includes: ['Full exterior wash', 'Interior vacuum', 'Dashboard wipe', 'Window polish', 'Tyre dressing', 'Air freshener'] },
  { icon: '🔥', name: 'Deep Clean', time: '3 hrs', price: '₹1499', cat: 'premium', color: '#fef9c3', desc: 'Steam cleaning, odor removal, and engine bay. The most thorough clean we offer.', includes: ['Everything in Full Detail', 'Steam cleaning', 'Odor removal', 'Engine bay clean', 'Leather wipe', 'Door jams cleaned'] },
  { icon: '🛡️', name: 'Paint Protection', time: '2 hrs', price: '₹1999', cat: 'specialty', color: '#fce7f3', desc: 'Ceramic coating and wax application for lasting shine and UV protection.', includes: ['Paint decontamination', 'Clay bar treatment', 'Ceramic wax coat', 'UV protection', '3-month durability'] },
  { icon: '🪟', name: 'Glass Polish', time: '45 min', price: '₹499', cat: 'specialty', color: '#ede9fe', desc: 'Remove water spots, wiper marks and haziness from all glass surfaces.', includes: ['Water spot removal', 'Wiper mark removal', 'Haziness correction', 'Rain-repellent coat', 'All glass surfaces'] },
  { icon: '🏎️', name: 'Premium Wax', time: '60 min', price: '₹999', cat: 'specialty', color: '#ffedd5', desc: 'Hand-applied carnauba wax for deep gloss, water beading, and paint protection.', includes: ['Surface prep wash', 'Carnauba wax applied', 'Machine polish', 'Hand buff', '1-month shine guarantee'] },
  { icon: '🧽', name: 'Interior Only', time: '60 min', price: '₹599', cat: 'basic', color: '#f0fdf4', desc: 'Focus entirely on the interior — seats, carpets, dashboard, and all surfaces.', includes: ['Seat vacuum', 'Floor mat clean', 'Dashboard polish', 'AC vent cleaning', 'Boot space clean'] },
  { icon: '🚿', name: 'Underbody Wash', time: '20 min', price: '₹199', cat: 'basic', color: '#f0f9ff', desc: 'High-pressure wash of the car underbody to remove mud, grime and salt buildup.', includes: ['High-pressure rinse', 'Rust protection spray', 'Underbody inspection', 'Wheel arch clean'] },
];

const cats = ['all', 'basic', 'premium', 'specialty'];

export default function Services() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? allServices : allServices.filter(s => s.cat === active);

  return (
    <div style={{ paddingTop: '68px' }}>
      <div style={s.pageHero}>
        <span style={s.tag}>What We Offer</span>
        <h1 style={s.pageH1}>Our <span style={s.blue}>Services</span></h1>
        <p style={s.pageSub}>From a quick rinse to a full luxury detail — we have the right service for your car and your schedule.</p>
      </div>

      <section style={s.section}>
        <div style={s.container}>
          <div style={s.filters}>
            {cats.map(c => (
              <button key={c} onClick={() => setActive(c)} style={{ ...s.filter, background: active === c ? '#1a6bff' : 'white', color: active === c ? 'white' : '#4a5a72', border: active === c ? '2px solid #1a6bff' : '2px solid #e2e8f0' }}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>

          <div style={s.grid}>
            {filtered.map((sv, i) => (
              <div key={i} style={s.card}>
                <div style={{ ...s.cardTop, background: sv.color }}>
                  <span style={s.icon}>{sv.icon}</span>
                  <div style={s.meta}>
                    <span style={s.catTag}>{sv.cat}</span>
                    <strong style={s.price}>{sv.price}</strong>
                  </div>
                </div>
                <div style={s.cardBody}>
                  <div style={s.cardHeader}>
                    <h3 style={s.cardTitle}>{sv.name}</h3>
                    <span style={s.time}>⏱ {sv.time}</span>
                  </div>
                  <p style={s.desc}>{sv.desc}</p>
                  <div style={s.includes}>
                    {sv.includes.map(inc => (
                      <div key={inc} style={s.include}><span style={s.check}>✓</span>{inc}</div>
                    ))}
                  </div>
                  <Link to="/book" style={s.bookBtn}>Book This Service →</Link>
                </div>
              </div>
            ))}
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
  pageSub: { color: '#4a5a72', fontSize: '1rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 },
  section: { padding: '60px 5%' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  filters: { display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem', justifyContent: 'center' },
  filter: { padding: '9px 22px', borderRadius: '100px', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'Plus Jakarta Sans',sans-serif" },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.5rem' },
  card: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', transition: 'box-shadow 0.2s, transform 0.2s' },
  cardTop: { padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  icon: { fontSize: '2.5rem' },
  meta: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' },
  catTag: { background: 'rgba(0,0,0,0.08)', borderRadius: '100px', padding: '2px 10px', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#0f1c2e' },
  price: { fontSize: '1.4rem', color: '#0f1c2e', fontFamily: "'Playfair Display',serif" },
  cardBody: { padding: '1.5rem' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' },
  cardTitle: { fontSize: '1.15rem', fontWeight: 700, color: '#0f1c2e' },
  time: { fontSize: '0.82rem', color: '#8a9ab2', fontWeight: 500 },
  desc: { color: '#4a5a72', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: '1.2rem' },
  includes: { display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' },
  include: { display: 'flex', gap: '8px', fontSize: '0.85rem', color: '#0f1c2e', alignItems: 'center' },
  check: { color: '#22c55e', fontWeight: 700, fontSize: '0.85rem' },
  bookBtn: { display: 'block', textAlign: 'center', background: 'linear-gradient(135deg,#1a6bff,#0047cc)', color: 'white', padding: '11px', borderRadius: '8px', fontWeight: 700, fontSize: '0.88rem' },
};
