import React from 'react';
import { Link } from 'react-router-dom';

const team = [
  { name: 'Suresh Kumar', role: 'Founder & CEO', emoji: '👨‍💼', desc: '15+ years in automotive care. Started SparkleWash from a single bay in 2010.' },
  { name: 'Priya Menon', role: 'Operations Manager', emoji: '👩‍💼', desc: 'Ensures every car is treated to the highest standard. Quality is her obsession.' },
  { name: 'Ravi Shankar', role: 'Head Technician', emoji: '👨‍🔧', desc: 'Certified detailing expert with 10+ years of hands-on experience.' },
  { name: 'Anjali Nair', role: 'Customer Relations', emoji: '👩‍💻', desc: 'Makes sure every customer leaves with a smile — and a spotless car.' },
];

const milestones = [
  { year: '2010', title: 'Founded', desc: 'Started with one bay and a dream to make car care easy and affordable.' },
  { year: '2014', title: 'Expanded', desc: 'Opened our second location and introduced premium detailing packages.' },
  { year: '2018', title: 'Online Booking', desc: 'Launched India\'s first seamless car wash booking app in Bengaluru.' },
  { year: '2022', title: '10,000 Cars', desc: 'Hit our 10,000 cars milestone. A city that trusts us.' },
  { year: '2024', title: 'Eco Certified', desc: 'Became a certified eco-friendly car wash using waterless technology.' },
];

export default function About() {
  return (
    <div style={{ paddingTop: '68px' }}>
      <div style={s.pageHero}>
        <span style={s.tag}>Our Story</span>
        <h1 style={s.pageH1}>We're <span style={s.blue}>passionate</span> about clean cars</h1>
        <p style={s.pageSub}>SparkleWash started in a single garage bay in 2010. Today, we're Bengaluru's most trusted car care destination — and we're just getting started.</p>
      </div>

      {/* Mission */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={s.missionGrid}>
            <div>
              <span style={s.tag}>Our Mission</span>
              <h2 style={s.h2}>Clean cars, happy <span style={s.blue}>customers</span></h2>
              <p style={s.body}>We believe every car deserves professional care — not just a rinse. That's why we obsess over every detail, use the finest products, and train our team to handle every vehicle with the care it deserves.</p>
              <p style={{ ...s.body, marginTop: '1rem' }}>From a dusty hatchback to a luxury SUV, we treat every car like it's our own. Our promise: you'll always drive away satisfied.</p>
              <div style={s.values}>
                {[['🌿','Eco-Friendly'],['⭐','Quality First'],['⚡','Always On Time'],['🤝','Honest Pricing']].map(([icon,val]) => (
                  <div key={val} style={s.valueChip}>{icon} {val}</div>
                ))}
              </div>
            </div>
            <div style={s.statsBox}>
              {[['10,000+','Happy Customers'],['4.9/5','Average Rating'],['15','Years of Experience'],['2','Locations in Bengaluru'],['100%','Satisfaction Guaranteed']].map(([num, label]) => (
                <div key={label} style={s.statRow}>
                  <strong style={s.statNum}>{num}</strong>
                  <span style={s.statLabel}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ ...s.section, background: '#f7f9fc' }}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <span style={s.tag}>Our Journey</span>
            <h2 style={s.h2}>From one bay to <span style={s.blue}>thousands</span> of smiles</h2>
          </div>
          <div style={s.timeline}>
            {milestones.map((m, i) => (
              <div key={i} style={{ ...s.milestone, flexDirection: i % 2 === 0 ? 'row' : 'row-reverse' }}>
                <div style={s.milestoneContent}>
                  <div style={s.milestoneYear}>{m.year}</div>
                  <h3 style={s.milestoneTitle}>{m.title}</h3>
                  <p style={s.milestoneDesc}>{m.desc}</p>
                </div>
                <div style={s.milestoneDot}>●</div>
                <div style={{ flex: 1 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <span style={s.tag}>Meet the Team</span>
            <h2 style={s.h2}>The people behind <span style={s.blue}>the shine</span></h2>
          </div>
          <div style={s.teamGrid}>
            {team.map((t, i) => (
              <div key={i} style={s.teamCard}>
                <div style={s.teamEmoji}>{t.emoji}</div>
                <h3 style={s.teamName}>{t.name}</h3>
                <div style={s.teamRole}>{t.role}</div>
                <p style={s.teamDesc}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={s.ctaBanner}>
        <div style={s.container}>
          <div style={s.ctaInner}>
            <div>
              <h2 style={s.ctaH2}>Come visit us today</h2>
              <p style={s.ctaSub}>Walk in or book ahead. We're ready for you.</p>
            </div>
            <Link to="/book" style={s.ctaBtn}>Book Appointment →</Link>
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
  pageSub: { color: '#4a5a72', fontSize: '1rem', maxWidth: '580px', margin: '0 auto', lineHeight: 1.75 },
  section: { padding: '70px 5%' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  sectionHead: { textAlign: 'center', marginBottom: '3rem' },
  h2: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3.5vw,2.4rem)', color: '#0f1c2e' },
  missionGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' },
  body: { color: '#4a5a72', lineHeight: 1.75, fontSize: '0.95rem' },
  values: { display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: '1.5rem' },
  valueChip: { background: '#e8f0ff', color: '#1a6bff', padding: '7px 16px', borderRadius: '100px', fontSize: '0.82rem', fontWeight: 700 },
  statsBox: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0' },
  statRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid #f1f5f9' },
  statNum: { fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: '#1a6bff' },
  statLabel: { color: '#4a5a72', fontSize: '0.9rem' },
  timeline: { maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0' },
  milestone: { display: 'flex', alignItems: 'center', gap: '1.5rem', paddingBottom: '2rem' },
  milestoneContent: { flex: 1, background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem 1.5rem' },
  milestoneYear: { color: '#1a6bff', fontWeight: 800, fontSize: '1rem', marginBottom: '0.3rem' },
  milestoneTitle: { fontSize: '1.05rem', fontWeight: 700, color: '#0f1c2e', marginBottom: '0.3rem' },
  milestoneDesc: { color: '#4a5a72', fontSize: '0.88rem', lineHeight: 1.6 },
  milestoneDot: { color: '#1a6bff', fontSize: '1.5rem', flexShrink: 0 },
  teamGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.5rem' },
  teamCard: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '2rem', textAlign: 'center' },
  teamEmoji: { fontSize: '3rem', marginBottom: '1rem' },
  teamName: { fontSize: '1.05rem', fontWeight: 700, color: '#0f1c2e', marginBottom: '0.3rem' },
  teamRole: { color: '#1a6bff', fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '0.8rem' },
  teamDesc: { color: '#4a5a72', fontSize: '0.86rem', lineHeight: 1.65 },
  ctaBanner: { background: 'linear-gradient(135deg,#1a6bff,#0047cc)', padding: '60px 5%' },
  ctaInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' },
  ctaH2: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: 'white', marginBottom: '0.5rem' },
  ctaSub: { color: 'rgba(255,255,255,0.75)', fontSize: '1rem' },
  ctaBtn: { background: 'white', color: '#1a6bff', padding: '14px 28px', borderRadius: '10px', fontWeight: 800, fontSize: '0.95rem', whiteSpace: 'nowrap' },
};
