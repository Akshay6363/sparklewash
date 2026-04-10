import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', phone: '', subject: '', message: '' });
  };

  return (
    <div style={{ paddingTop: '68px' }}>
      <div style={s.pageHero}>
        <span style={s.tag}>Get In Touch</span>
        <h1 style={s.pageH1}>We'd love to <span style={s.blue}>hear from you</span></h1>
        <p style={s.pageSub}>Questions, feedback, or just want to say hi — we're here for all of it.</p>
      </div>

      <section style={s.section}>
        <div style={s.container}>
          <div style={s.grid}>
            {/* Info */}
            <div style={s.infoSide}>
              <h2 style={s.h2}>Visit us or <span style={s.blue}>reach out</span></h2>
              <p style={s.body}>We're always happy to help. Stop by, call us, or shoot us a message and we'll get back to you quickly.</p>

              <div style={s.infoCards}>
                {[
                  { icon: '📍', title: 'Our Location', lines: ['12, MG Road', 'Bengaluru, Karnataka 560001'] },
                  { icon: '📞', title: 'Phone', lines: ['+91 98765 43210', 'Available 7AM – 8PM'] },
                  { icon: '📧', title: 'Email', lines: ['hello@sparklewash.in', 'We reply within 2 hours'] },
                  { icon: '🕐', title: 'Working Hours', lines: ['Mon – Sat: 7:00 AM – 8:00 PM', 'Sunday: 8:00 AM – 6:00 PM'] },
                ].map((info, i) => (
                  <div key={i} style={s.infoCard}>
                    <div style={s.infoIcon}>{info.icon}</div>
                    <div>
                      <div style={s.infoTitle}>{info.title}</div>
                      {info.lines.map(l => <div key={l} style={s.infoLine}>{l}</div>)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div style={s.mapPlaceholder}>
                <span style={{ fontSize: '3rem' }}>🗺️</span>
                <div style={s.mapLabel}>12, MG Road, Bengaluru</div>
                <div style={s.mapSub}>Click to open in Google Maps</div>
              </div>
            </div>

            {/* Form */}
            <div style={s.formCard}>
              <h3 style={s.formTitle}>Send us a message</h3>

              {sent ? (
                <div style={s.successBox}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✅</div>
                  <h3 style={s.successTitle}>Message Sent!</h3>
                  <p style={s.successText}>We'll get back to you within 2 hours. Thanks for reaching out!</p>
                  <button onClick={() => setSent(false)} style={s.resetBtn}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <div style={s.row}>
                    <div style={s.field}>
                      <label style={s.label}>Your Name *</label>
                      <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="John Doe" style={s.input} />
                    </div>
                    <div style={s.field}>
                      <label style={s.label}>Phone *</label>
                      <input required value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 99999 99999" style={s.input} />
                    </div>
                  </div>
                  <div style={s.field}>
                    <label style={s.label}>Subject</label>
                    <select value={form.subject} onChange={e => set('subject', e.target.value)} style={s.input}>
                      <option value="">Select a topic</option>
                      <option>Booking Help</option>
                      <option>Service Enquiry</option>
                      <option>Pricing Question</option>
                      <option>Feedback / Complaint</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div style={s.field}>
                    <label style={s.label}>Message *</label>
                    <textarea required value={form.message} onChange={e => set('message', e.target.value)} rows={5} placeholder="How can we help you?" style={{ ...s.input, resize: 'vertical' }} />
                  </div>
                  <button type="submit" style={s.submitBtn}>Send Message →</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick */}
      <section style={{ ...s.section, background: '#f7f9fc' }}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <span style={s.tag}>Quick Answers</span>
            <h2 style={s.h2}>Common <span style={s.blue}>questions</span></h2>
          </div>
          <div style={s.faqGrid}>
            {[
              ['Do I need to book in advance?', 'Walk-ins are welcome! But booking ahead guarantees your time slot, especially on weekends.'],
              ['How long does a wash take?', 'Express Wash: 15 min. Full Detail: 90 min. Deep Clean: 3 hours. We always try to finish early.'],
              ['Do you offer pickup & drop?', 'Yes! Our Elite plan includes free pickup and drop in the Bengaluru area. Contact us for details.'],
              ['What if I\'m not satisfied?', 'We offer a 100% satisfaction guarantee. If something\'s not right, we\'ll redo it — no questions asked.'],
            ].map(([q, a]) => (
              <div key={q} style={s.faqCard}>
                <div style={s.faqQ}>{q}</div>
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
  pageSub: { color: '#4a5a72', fontSize: '1rem', lineHeight: 1.7 },
  section: { padding: '70px 5%' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'start' },
  infoSide: {},
  h2: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.6rem,3vw,2.2rem)', color: '#0f1c2e', marginBottom: '0.8rem' },
  body: { color: '#4a5a72', lineHeight: 1.75, fontSize: '0.95rem', marginBottom: '2rem' },
  infoCards: { display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' },
  infoCard: { display: 'flex', gap: '1rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' },
  infoIcon: { fontSize: '1.5rem', flexShrink: 0 },
  infoTitle: { fontWeight: 700, color: '#0f1c2e', fontSize: '0.88rem', marginBottom: '0.3rem' },
  infoLine: { color: '#4a5a72', fontSize: '0.85rem', lineHeight: 1.6 },
  mapPlaceholder: { background: '#e8f0ff', borderRadius: '12px', padding: '2rem', textAlign: 'center', cursor: 'pointer', border: '2px dashed #93c5fd' },
  mapLabel: { fontWeight: 700, color: '#0f1c2e', marginTop: '0.5rem', fontSize: '0.9rem' },
  mapSub: { color: '#1a6bff', fontSize: '0.8rem', marginTop: '4px' },
  formCard: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '2.5rem', boxShadow: '0 4px 24px rgba(0,0,0,0.05)' },
  formTitle: { fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: '#0f1c2e', marginBottom: '2rem', fontWeight: 700 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  field: { marginBottom: '1.2rem' },
  label: { display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#4a5a72', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px' },
  input: { width: '100%', padding: '12px 14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '0.92rem', color: '#0f1c2e', outline: 'none', background: 'white' },
  submitBtn: { width: '100%', padding: '14px', background: 'linear-gradient(135deg,#1a6bff,#0047cc)', color: 'white', border: 'none', borderRadius: '10px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 4px 16px rgba(26,107,255,0.25)' },
  successBox: { textAlign: 'center', padding: '2rem 0' },
  successTitle: { fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: '#0f1c2e', marginBottom: '0.5rem' },
  successText: { color: '#4a5a72', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '1.5rem' },
  resetBtn: { background: '#e8f0ff', color: '#1a6bff', border: 'none', padding: '10px 22px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Plus Jakarta Sans',sans-serif" },
  sectionHead: { textAlign: 'center', marginBottom: '2.5rem' },
  faqGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.2rem' },
  faqCard: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' },
  faqQ: { fontWeight: 700, color: '#0f1c2e', fontSize: '0.92rem', marginBottom: '0.5rem' },
  faqA: { color: '#4a5a72', fontSize: '0.88rem', lineHeight: 1.65 },
};
