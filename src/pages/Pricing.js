import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Basic', emoji: '💧',
    monthly: 999, yearly: 799,
    desc: 'Great for casual car owners',
    features: ['2 Express Washes/month', 'Interior vacuum', 'Window cleaning', 'Wheel clean', 'Air freshener', 'Priority booking'],
    notIn: ['Wax polish', 'Engine clean', 'Paint protection'],
    color: '#dbeafe', btnStyle: 'outline',
  },
  {
    name: 'Pro', emoji: '✨',
    monthly: 2499, yearly: 1999,
    desc: 'Our most popular plan',
    features: ['4 Full Detail washes/month', 'Interior vacuum & wipe', 'Tyre dressing', 'Dashboard polish', 'Window polish', 'Wax polish included', 'Priority booking'],
    notIn: ['Engine clean'],
    color: '#1a6bff', btnStyle: 'filled', popular: true,
  },
  {
    name: 'Elite', emoji: '🔥',
    monthly: 4999, yearly: 3999,
    desc: 'The ultimate car care plan',
    features: ['Unlimited washes', 'Monthly deep clean', 'Engine bay cleaning', 'Ceramic wax coating', 'Leather conditioning', 'Odor removal', 'Dedicated slot', 'Free pickup & drop'],
    notIn: [],
    color: '#fef9c3', btnStyle: 'outline',
  },
];

const addonList = [
  { icon: '🪟', name: 'Glass Polish', price: '₹499' },
  { icon: '🛡️', name: 'Paint Protection', price: '₹1,999' },
  { icon: '🌬️', name: 'Odor Removal', price: '₹399' },
  { icon: '🏎️', name: 'Engine Bay Wash', price: '₹699' },
  { icon: '💺', name: 'Leather Conditioning', price: '₹799' },
  { icon: '🚿', name: 'Underbody Wash', price: '₹199' },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <div style={{ paddingTop: '68px' }}>
      <div style={s.pageHero}>
        <span style={s.tag}>Transparent Pricing</span>
        <h1 style={s.pageH1}>Simple, honest <span style={s.blue}>pricing</span></h1>
        <p style={s.pageSub}>No hidden fees. No surprises. Just clean cars and clear bills.</p>

        <div style={s.toggle}>
          <span style={{ fontWeight: !yearly ? 700 : 400, color: !yearly ? '#0f1c2e' : '#8a9ab2' }}>Monthly</span>
          <div style={{ ...s.track, background: yearly ? '#1a6bff' : '#cbd5e1' }} onClick={() => setYearly(!yearly)}>
            <div style={{ ...s.thumb, transform: yearly ? 'translateX(22px)' : 'translateX(2px)' }} />
          </div>
          <span style={{ fontWeight: yearly ? 700 : 400, color: yearly ? '#0f1c2e' : '#8a9ab2' }}>
            Yearly <span style={s.saveBadge}>Save 20%</span>
          </span>
        </div>
      </div>

      <section style={s.section}>
        <div style={s.container}>
          <div style={s.plansGrid}>
            {plans.map((p) => (
              <div key={p.name} style={{ ...s.planCard, border: p.popular ? '2px solid #1a6bff' : '1px solid #e2e8f0', transform: p.popular ? 'scale(1.03)' : 'scale(1)', boxShadow: p.popular ? '0 12px 48px rgba(26,107,255,0.15)' : 'none' }}>
                {p.popular && <div style={s.popularBadge}>⭐ Most Popular</div>}
                <div style={{ ...s.planTop, background: p.popular ? 'linear-gradient(135deg,#1a6bff,#0047cc)' : p.color }}>
                  <div style={s.planEmoji}>{p.emoji}</div>
                  <div style={{ color: p.popular ? 'white' : '#0f1c2e' }}>
                    <div style={s.planName}>{p.name}</div>
                    <div style={{ ...s.planDesc, color: p.popular ? 'rgba(255,255,255,0.8)' : '#4a5a72' }}>{p.desc}</div>
                  </div>
                </div>
                <div style={s.planBody}>
                  <div style={s.priceRow}>
                    <span style={s.currency}>₹</span>
                    <span style={s.amount}>{yearly ? p.yearly : p.monthly}</span>
                    <span style={s.per}>/month</span>
                  </div>
                  <div style={s.featureList}>
                    {p.features.map(f => <div key={f} style={s.feat}><span style={s.check}>✓</span><span>{f}</span></div>)}
                    {p.notIn.map(f => <div key={f} style={s.feat}><span style={s.cross}>✕</span><span style={s.faded}>{f}</span></div>)}
                  </div>
                  <Link to="/book" style={{ ...s.planBtn, background: p.popular ? 'linear-gradient(135deg,#1a6bff,#0047cc)' : 'white', color: p.popular ? 'white' : '#1a6bff', border: p.popular ? 'none' : '2px solid #1a6bff' }}>
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADDONS */}
      <section style={{ ...s.section, background: '#f7f9fc' }}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <span style={s.tag}>Add-on Services</span>
            <h2 style={s.h2}>Customize your <span style={s.blue}>experience</span></h2>
            <p style={s.sub}>Add any of these to any plan or one-time wash</p>
          </div>
          <div style={s.addonGrid}>
            {addonList.map((a, i) => (
              <div key={i} style={s.addonCard}>
                <span style={s.addonIcon}>{a.icon}</span>
                <span style={s.addonName}>{a.name}</span>
                <strong style={s.addonPrice}>{a.price}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <span style={s.tag}>FAQ</span>
            <h2 style={s.h2}>Common <span style={s.blue}>questions</span></h2>
          </div>
          <div style={s.faqGrid}>
            {[
              ['Can I cancel my plan anytime?', 'Yes, you can cancel anytime. No lock-in period, no cancellation fees.'],
              ['Do unused washes roll over?', 'Unused washes in the Basic and Pro plans roll over for up to 30 days.'],
              ['Can I upgrade my plan?', 'Absolutely! You can upgrade at any time and pay only the difference.'],
              ['What payment methods do you accept?', 'UPI, credit/debit cards, net banking, and cash at the location.'],
            ].map(([q, a]) => (
              <div key={q} style={s.faqCard}>
                <div style={s.faqQ}>❓ {q}</div>
                <div style={s.faqA}>{a}</div>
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
  pageSub: { color: '#4a5a72', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.7 },
  toggle: { display: 'inline-flex', alignItems: 'center', gap: '12px', fontSize: '0.92rem' },
  track: { width: '48px', height: '26px', borderRadius: '100px', cursor: 'pointer', position: 'relative', transition: 'background 0.3s' },
  thumb: { position: 'absolute', top: '3px', width: '20px', height: '20px', borderRadius: '50%', background: 'white', transition: 'transform 0.3s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' },
  saveBadge: { background: '#dcfce7', color: '#15803d', borderRadius: '4px', padding: '1px 8px', fontSize: '0.72rem', fontWeight: 700, marginLeft: '4px' },
  section: { padding: '70px 5%' },
  container: { maxWidth: '1100px', margin: '0 auto' },
  plansGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem', alignItems: 'center' },
  planCard: { background: 'white', borderRadius: '20px', overflow: 'hidden', position: 'relative' },
  popularBadge: { position: 'absolute', top: '-1px', right: '20px', background: '#ff6b2b', color: 'white', padding: '4px 14px', borderRadius: '0 0 10px 10px', fontSize: '0.72rem', fontWeight: 700 },
  planTop: { padding: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' },
  planEmoji: { fontSize: '2.5rem' },
  planName: { fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', fontWeight: 700, lineHeight: 1 },
  planDesc: { fontSize: '0.82rem', marginTop: '4px' },
  planBody: { padding: '1.5rem 2rem 2rem' },
  priceRow: { display: 'flex', alignItems: 'baseline', gap: '2px', marginBottom: '1.5rem' },
  currency: { fontSize: '1.2rem', color: '#0f1c2e', fontWeight: 700 },
  amount: { fontFamily: "'Playfair Display',serif", fontSize: '3rem', color: '#0f1c2e', lineHeight: 1 },
  per: { color: '#8a9ab2', fontSize: '0.85rem', marginLeft: '4px' },
  featureList: { display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.8rem' },
  feat: { display: 'flex', gap: '8px', fontSize: '0.88rem', color: '#0f1c2e', alignItems: 'center' },
  check: { color: '#22c55e', fontWeight: 700, minWidth: '14px' },
  cross: { color: '#cbd5e1', minWidth: '14px' },
  faded: { color: '#cbd5e1', textDecoration: 'line-through' },
  planBtn: { display: 'block', textAlign: 'center', padding: '13px', borderRadius: '10px', fontWeight: 700, fontSize: '0.95rem' },
  sectionHead: { textAlign: 'center', marginBottom: '2.5rem' },
  h2: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3.5vw,2.4rem)', color: '#0f1c2e' },
  sub: { color: '#4a5a72', fontSize: '0.95rem', marginTop: '0.5rem' },
  addonGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '1rem' },
  addonCard: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', textAlign: 'center' },
  addonIcon: { fontSize: '1.8rem' },
  addonName: { fontSize: '0.88rem', fontWeight: 600, color: '#0f1c2e' },
  addonPrice: { fontSize: '1rem', color: '#1a6bff' },
  faqGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.2rem' },
  faqCard: { background: '#f7f9fc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' },
  faqQ: { fontWeight: 700, color: '#0f1c2e', fontSize: '0.92rem', marginBottom: '0.5rem' },
  faqA: { color: '#4a5a72', fontSize: '0.88rem', lineHeight: 1.65 },
};
