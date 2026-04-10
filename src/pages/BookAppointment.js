import React, { useState } from 'react';

const services = ['Express Wash','Full Detail','Deep Clean','Paint Protection','Glass Polish','Premium Wax','Interior Only','Underbody Wash'];
const carTypes = ['Hatchback','Sedan','SUV / MUV','Luxury Sedan','Sports Car','Van / Minivan'];
const timeSlots = ['7:00 AM','7:30 AM','8:00 AM','8:30 AM','9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','12:30 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM'];
const addons = [
  { id:'glass', label:'Glass Polish', price:499 },
  { id:'wax', label:'Premium Wax', price:999 },
  { id:'odor', label:'Odor Removal', price:399 },
  { id:'engine', label:'Engine Bay Wash', price:699 },
  { id:'leather', label:'Leather Conditioning', price:799 },
];

const pricingMap = { 'Express Wash':299,'Full Detail':799,'Deep Clean':1499,'Paint Protection':1999,'Glass Polish':499,'Premium Wax':999,'Interior Only':599,'Underbody Wash':199 };

function getTodayStr() {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

function getDates() {
  const dates = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    dates.push({ value: d.toISOString().split('T')[0], label, day: d.toLocaleDateString('en-IN', { weekday: 'short' }), date: d.getDate(), month: d.toLocaleDateString('en-IN', { month: 'short' }) });
  }
  return dates;
}

export default function BookAppointment() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service: '', carType: '', carNumber: '', carModel: '', date: '', time: '', addons: [], name: '', phone: '', email: '', note: '', payment: 'cash' });
  const [confirmed, setConfirmed] = useState(false);
  const dates = getDates();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleAddon = (id) => {
    setForm(f => ({ ...f, addons: f.addons.includes(id) ? f.addons.filter(a => a !== id) : [...f.addons, id] }));
  };

  const basePrice = pricingMap[form.service] || 0;
  const addonTotal = form.addons.reduce((sum, id) => { const a = addons.find(a => a.id === id); return sum + (a ? a.price : 0); }, 0);
  const total = basePrice + addonTotal;

  const confirm = () => setConfirmed(true);

  if (confirmed) return (
    <div style={{ paddingTop: '68px', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f7f9fc' }}>
      <div style={s.successCard}>
        <div style={s.successIcon}>✅</div>
        <h2 style={s.successH2}>Booking Confirmed!</h2>
        <p style={s.successSub}>Your appointment has been booked. We'll send a confirmation to <strong>{form.phone}</strong> on WhatsApp.</p>
        <div style={s.bookingSummary}>
          <div style={s.summaryRow}><span>Service</span><strong>{form.service}</strong></div>
          <div style={s.summaryRow}><span>Date & Time</span><strong>{form.date} at {form.time}</strong></div>
          <div style={s.summaryRow}><span>Car</span><strong>{form.carModel} ({form.carNumber})</strong></div>
          <div style={s.summaryRow}><span>Total Amount</span><strong style={{ color: '#1a6bff' }}>₹{total.toLocaleString()}</strong></div>
          <div style={s.summaryRow}><span>Booking ID</span><strong>#SPK{Math.floor(10000 + Math.random()*90000)}</strong></div>
        </div>
        <button onClick={() => { setConfirmed(false); setStep(1); setForm({ service:'',carType:'',carNumber:'',carModel:'',date:'',time:'',addons:[],name:'',phone:'',email:'',note:'',payment:'cash' }); }} style={s.newBtn}>
          Book Another Appointment
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: '68px', background: '#f7f9fc', minHeight: '100vh' }}>
      <div style={s.pageHero}>
        <span style={s.tag}>Easy Online Booking</span>
        <h1 style={s.pageH1}>Book Your <span style={s.blue}>Appointment</span></h1>
        <p style={s.pageSub}>4 quick steps. Takes less than 2 minutes.</p>
      </div>

      <div style={s.main}>
        {/* Steps bar */}
        <div style={s.stepsBar}>
          {['Service & Car','Date & Time','Add-ons','Your Details'].map((label, i) => (
            <div key={i} style={s.stepItem}>
              <div style={{ ...s.stepCircle, background: step > i+1 ? '#22c55e' : step === i+1 ? '#1a6bff' : '#e2e8f0', color: step >= i+1 ? 'white' : '#8a9ab2' }}>
                {step > i+1 ? '✓' : i+1}
              </div>
              <span style={{ ...s.stepLabel, color: step === i+1 ? '#1a6bff' : '#8a9ab2', fontWeight: step === i+1 ? 700 : 400 }}>{label}</span>
              {i < 3 && <div style={{ ...s.stepLine, background: step > i+1 ? '#22c55e' : '#e2e8f0' }} />}
            </div>
          ))}
        </div>

        <div style={s.formArea}>
          {/* STEP 1 */}
          {step === 1 && (
            <div style={s.stepContent}>
              <h2 style={s.stepH2}>Choose your service & car</h2>

              <div style={s.fieldGroup}>
                <label style={s.label}>Select Service *</label>
                <div style={s.serviceGrid}>
                  {services.map(sv => (
                    <div key={sv} onClick={() => set('service', sv)} style={{ ...s.serviceChip, background: form.service === sv ? '#1a6bff' : 'white', color: form.service === sv ? 'white' : '#0f1c2e', border: form.service === sv ? '2px solid #1a6bff' : '2px solid #e2e8f0' }}>
                      {sv}
                      {form.service === sv && <span style={s.chipCheck}>✓</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Car Type *</label>
                <div style={s.carTypeGrid}>
                  {carTypes.map(ct => (
                    <div key={ct} onClick={() => set('carType', ct)} style={{ ...s.carChip, background: form.carType === ct ? '#e8f0ff' : 'white', border: form.carType === ct ? '2px solid #1a6bff' : '2px solid #e2e8f0', color: form.carType === ct ? '#1a6bff' : '#4a5a72' }}>
                      {ct}
                    </div>
                  ))}
                </div>
              </div>

              <div style={s.row}>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Car Number *</label>
                  <input placeholder="KA 01 AB 1234" value={form.carNumber} onChange={e => set('carNumber', e.target.value.toUpperCase())} style={s.input} />
                </div>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Car Model *</label>
                  <input placeholder="e.g. Honda City, Swift" value={form.carModel} onChange={e => set('carModel', e.target.value)} style={s.input} />
                </div>
              </div>

              <button onClick={() => form.service && form.carType && form.carNumber && form.carModel && setStep(2)} style={{ ...s.nextBtn, opacity: form.service && form.carType && form.carNumber && form.carModel ? 1 : 0.4 }}>
                Continue →
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div style={s.stepContent}>
              <h2 style={s.stepH2}>Pick your date & time</h2>

              <div style={s.fieldGroup}>
                <label style={s.label}>Select Date *</label>
                <div style={s.dateScroll}>
                  {dates.map(d => (
                    <div key={d.value} onClick={() => set('date', d.value)} style={{ ...s.dateCard, background: form.date === d.value ? '#1a6bff' : 'white', color: form.date === d.value ? 'white' : '#0f1c2e', border: form.date === d.value ? '2px solid #1a6bff' : '2px solid #e2e8f0' }}>
                      <span style={{ fontSize: '0.7rem', opacity: 0.75 }}>{d.day}</span>
                      <strong style={{ fontSize: '1.3rem' }}>{d.date}</strong>
                      <span style={{ fontSize: '0.72rem', opacity: 0.75 }}>{d.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Select Time Slot *</label>
                <div style={s.timeGrid}>
                  {timeSlots.map(t => (
                    <div key={t} onClick={() => set('time', t)} style={{ ...s.timeChip, background: form.time === t ? '#1a6bff' : 'white', color: form.time === t ? 'white' : '#0f1c2e', border: form.time === t ? '2px solid #1a6bff' : '2px solid #e2e8f0' }}>
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div style={s.navBtns}>
                <button onClick={() => setStep(1)} style={s.backBtn}>← Back</button>
                <button onClick={() => form.date && form.time && setStep(3)} style={{ ...s.nextBtn, opacity: form.date && form.time ? 1 : 0.4 }}>Continue →</button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div style={s.stepContent}>
              <h2 style={s.stepH2}>Any add-ons? (Optional)</h2>
              <p style={s.stepSub}>Enhance your wash with these popular extras</p>

              <div style={s.addonList}>
                {addons.map(a => (
                  <div key={a.id} onClick={() => toggleAddon(a.id)} style={{ ...s.addonRow, background: form.addons.includes(a.id) ? '#e8f0ff' : 'white', border: form.addons.includes(a.id) ? '2px solid #1a6bff' : '2px solid #e2e8f0' }}>
                    <div style={s.addonCheck}>
                      <div style={{ ...s.checkbox, background: form.addons.includes(a.id) ? '#1a6bff' : 'white', border: form.addons.includes(a.id) ? '2px solid #1a6bff' : '2px solid #cbd5e1' }}>
                        {form.addons.includes(a.id) && <span style={{ color: 'white', fontSize: '0.7rem' }}>✓</span>}
                      </div>
                      <span style={{ fontWeight: 600, color: '#0f1c2e' }}>{a.label}</span>
                    </div>
                    <span style={{ color: '#1a6bff', fontWeight: 700 }}>+₹{a.price}</span>
                  </div>
                ))}
              </div>

              <div style={s.priceSummary}>
                <div style={s.priceRow}><span>Base ({form.service})</span><span>₹{basePrice}</span></div>
                {form.addons.map(id => { const a = addons.find(x => x.id === id); return <div key={id} style={s.priceRow}><span>{a.label}</span><span>+₹{a.price}</span></div>; })}
                <div style={{ ...s.priceRow, borderTop: '1px solid #e2e8f0', marginTop: '8px', paddingTop: '8px', fontWeight: 700, fontSize: '1.05rem' }}>
                  <span>Total</span><span style={{ color: '#1a6bff' }}>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <div style={s.navBtns}>
                <button onClick={() => setStep(2)} style={s.backBtn}>← Back</button>
                <button onClick={() => setStep(4)} style={s.nextBtn}>Continue →</button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div style={s.stepContent}>
              <h2 style={s.stepH2}>Your details & confirm</h2>

              <div style={s.row}>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Full Name *</label>
                  <input placeholder="Your name" value={form.name} onChange={e => set('name', e.target.value)} style={s.input} />
                </div>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Phone (WhatsApp) *</label>
                  <input placeholder="+91 99999 99999" value={form.phone} onChange={e => set('phone', e.target.value)} style={s.input} />
                </div>
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Email (optional)</label>
                <input placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} style={s.input} />
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Payment Method</label>
                <div style={s.payGrid}>
                  {[['cash','💵 Cash at Location'],['upi','📱 UPI / QR Code'],['card','💳 Card']].map(([val, label]) => (
                    <div key={val} onClick={() => set('payment', val)} style={{ ...s.payChip, background: form.payment === val ? '#e8f0ff' : 'white', border: form.payment === val ? '2px solid #1a6bff' : '2px solid #e2e8f0', color: form.payment === val ? '#1a6bff' : '#4a5a72' }}>
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Special Requests</label>
                <textarea placeholder="Anything specific? Scratch locations, fragrance preference, etc." value={form.note} onChange={e => set('note', e.target.value)} rows={3} style={s.input} />
              </div>

              {/* Final Summary */}
              <div style={s.finalSummary}>
                <div style={s.summaryTitle}>📋 Booking Summary</div>
                {[['Service', form.service], ['Car', `${form.carModel} (${form.carNumber})`], ['Date', form.date], ['Time', form.time], ['Total', `₹${total.toLocaleString()}`], ['Payment', form.payment]].map(([k,v]) => (
                  <div key={k} style={s.summaryRow}><span style={{ color: '#4a5a72' }}>{k}</span><strong>{v}</strong></div>
                ))}
              </div>

              <div style={s.navBtns}>
                <button onClick={() => setStep(3)} style={s.backBtn}>← Back</button>
                <button onClick={() => form.name && form.phone && confirm()} style={{ ...s.nextBtn, background: 'linear-gradient(135deg,#22c55e,#15803d)', opacity: form.name && form.phone ? 1 : 0.4 }}>
                  ✅ Confirm Booking
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const s = {
  pageHero: { background: 'linear-gradient(135deg,#f7f9fc,#e8f0ff)', padding: '50px 5% 40px', textAlign: 'center' },
  tag: { display: 'inline-block', background: '#e8f0ff', color: '#1a6bff', borderRadius: '100px', padding: '5px 16px', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.8rem' },
  pageH1: { fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2rem,4vw,3rem)', color: '#0f1c2e', marginBottom: '1rem' },
  blue: { color: '#1a6bff' },
  pageSub: { color: '#4a5a72', fontSize: '1rem', lineHeight: 1.7 },
  main: { maxWidth: '860px', margin: '0 auto', padding: '2.5rem 5%' },
  stepsBar: { display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2.5rem', gap: 0 },
  stepItem: { display: 'flex', alignItems: 'center', gap: 0, position: 'relative' },
  stepCircle: { width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem', zIndex: 1, flexShrink: 0 },
  stepLabel: { fontSize: '0.75rem', position: 'absolute', top: '38px', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' },
  stepLine: { width: '60px', height: '2px', flexShrink: 0 },
  formArea: { background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' },
  stepContent: { padding: '2.5rem' },
  stepH2: { fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: '#0f1c2e', marginBottom: '1.8rem', fontWeight: 700 },
  stepSub: { color: '#4a5a72', fontSize: '0.9rem', marginTop: '-1.2rem', marginBottom: '1.5rem' },
  fieldGroup: { marginBottom: '1.5rem' },
  label: { display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#4a5a72', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '8px' },
  input: { width: '100%', padding: '12px 14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '0.95rem', color: '#0f1c2e', outline: 'none', transition: 'border-color 0.2s', background: 'white' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  serviceGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: '0.7rem' },
  serviceChip: { padding: '10px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.2s' },
  chipCheck: { marginLeft: '6px', fontSize: '0.8rem' },
  carTypeGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))', gap: '0.7rem' },
  carChip: { padding: '10px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', textAlign: 'center', transition: 'all 0.2s' },
  dateScroll: { display: 'flex', gap: '0.7rem', overflowX: 'auto', paddingBottom: '0.5rem' },
  dateCard: { padding: '12px 10px', borderRadius: '10px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', minWidth: '56px', transition: 'all 0.2s', flexShrink: 0 },
  timeGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(90px,1fr))', gap: '0.7rem' },
  timeChip: { padding: '9px 8px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', textAlign: 'center', transition: 'all 0.2s' },
  addonList: { display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' },
  addonRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' },
  addonCheck: { display: 'flex', gap: '12px', alignItems: 'center' },
  checkbox: { width: '20px', height: '20px', borderRadius: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  priceSummary: { background: '#f7f9fc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem 1.5rem', marginBottom: '1.5rem' },
  priceRow: { display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#4a5a72', marginBottom: '6px' },
  payGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.7rem' },
  payChip: { padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', textAlign: 'center', transition: 'all 0.2s' },
  finalSummary: { background: '#f7f9fc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem 1.5rem', marginBottom: '1.5rem' },
  summaryTitle: { fontWeight: 700, color: '#0f1c2e', marginBottom: '0.8rem', fontSize: '0.92rem' },
  summaryRow: { display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '6px' },
  navBtns: { display: 'flex', gap: '1rem', justifyContent: 'flex-end' },
  backBtn: { padding: '12px 24px', border: '2px solid #e2e8f0', borderRadius: '10px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', background: 'white', color: '#4a5a72', fontFamily: "'Plus Jakarta Sans',sans-serif" },
  nextBtn: { padding: '12px 32px', background: 'linear-gradient(135deg,#1a6bff,#0047cc)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans',sans-serif", transition: 'opacity 0.2s' },
  successCard: { background: 'white', borderRadius: '24px', padding: '3rem', maxWidth: '480px', width: '100%', textAlign: 'center', boxShadow: '0 12px 48px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0', margin: '2rem' },
  successIcon: { fontSize: '3.5rem', marginBottom: '1rem' },
  successH2: { fontFamily: "'Playfair Display',serif", fontSize: '2rem', color: '#0f1c2e', marginBottom: '0.7rem' },
  successSub: { color: '#4a5a72', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: '2rem' },
  bookingSummary: { background: '#f7f9fc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem 1.5rem', marginBottom: '2rem', textAlign: 'left' },
  newBtn: { background: 'linear-gradient(135deg,#1a6bff,#0047cc)', color: 'white', border: 'none', padding: '14px 28px', borderRadius: '10px', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans',sans-serif" },
};
