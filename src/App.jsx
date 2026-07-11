import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SERVICES, STATS, MODES, ROUTES } from './data.js';

/* ════════════════════════════════════════════════════════════════════════
   Helpers
   ════════════════════════════════════════════════════════════════════════ */

// Reveal-on-scroll: adds .in when the element enters the viewport.
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal') ?? [];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el, i) => { el.style.animationDelay = `${(i % 4) * 0.08}s`; io.observe(el); });
    return () => io.disconnect();
  });
  return ref;
}

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/* Stroke icon set: no emojis anywhere on the page */
function Icon({ name, className = 'w-5 h-5' }) {
  const p = {
    truck: <><path d="M1 8h13v8H1zM14 11h4l3 3v2h-7z" /><circle cx="6" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></>,
    plane: <path d="M10.5 20.5l2-6.5H19a1.5 1.5 0 0 0 0-3h-6.5l-2-6.5H8l1.5 6.5H5L3.5 9H2l1 4-1 4h1.5L5 15h4.5L8 20.5z" />,
    ship: <><path d="M3 14l1.5 4.5c.3.9 1.2 1.5 2.1 1.5h10.8c.9 0 1.8-.6 2.1-1.5L21 14l-9-2.5z" /><path d="M5 13V7h14v6M9 7V4h6v3M12 11.5V20" /></>,
    box: <><path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><path d="M3.3 7L12 12l8.7-5M12 22V12" /></>,
    zap: <path d="M13 2L3 14h8l-1 8 10-12h-8z" />,
    stamp: <><path d="M5 21h14M6 17h12v-3H6zM12 14V9" /><path d="M12 9a3 3 0 1 0-3-3c0 1.7 1.3 3 3 3z" /></>,
    radar: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><path d="M12 12l6-6" /><circle cx="12" cy="12" r="0.8" /></>,
    pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="2.6" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" />,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 6L2 7" /></>,
    check: <path d="M20 6L9 17l-5-5" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></>,
    coins: <><circle cx="8" cy="8" r="6" /><path d="M18.1 9.9a6 6 0 1 1-8.2 8.2" /></>,
    headset: <><path d="M3 13a9 9 0 0 1 18 0" /><rect x="2" y="13" width="4" height="7" rx="1.5" /><rect x="18" y="13" width="4" height="7" rx="1.5" /></>,
    leaf: <><path d="M11 20A7 7 0 0 1 4 13c0-6 6-10 16-10-1 10-5 17-9 17z" /><path d="M5 21c3-5 7-9 12-12" /></>,
  }[name];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {p}
    </svg>
  );
}

function Mark({ className = 'w-9 h-9' }) {
  return (
    <span className={`grid place-items-center rounded-xl bg-brand text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25)] ${className}`}>
      <Icon name="box" className="w-5 h-5" />
    </span>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Navbar
   ════════════════════════════════════════════════════════════════════════ */

function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [['Services', 'services'], ['Calculator', 'calculator'], ['About', 'about'], ['Contact', 'contact']];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${solid ? 'bg-ink/95 backdrop-blur border-b border-white/[0.06]' : 'bg-transparent'}`}>
      <nav className="mx-auto max-w-6xl px-5 h-[68px] flex items-center justify-between text-white">
        <a href="#top" className="flex items-center gap-2.5 font-display font-bold text-lg tracking-tight">
          <Mark /> CargoLink
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map(([t, id]) => (
            <button key={id} onClick={() => scrollTo(id)} className="tag text-white/65 hover:text-white transition">{t}</button>
          ))}
          <button onClick={() => scrollTo('calculator')} className="rounded-full bg-brand hover:bg-brand-dark px-5 py-2.5 font-semibold text-sm transition">Get a quote</button>
        </div>
        <button className="md:hidden text-2xl leading-none" onClick={() => setOpen((o) => !o)} aria-label="Menu">{open ? '✕' : '☰'}</button>
      </nav>
      {open && (
        <div className="md:hidden bg-ink/95 backdrop-blur px-5 pb-4 text-white">
          {links.map(([t, id]) => (
            <button key={id} onClick={() => { scrollTo(id); setOpen(false); }} className="block w-full text-left py-3 border-b border-white/10 tag text-white/80">{t}</button>
          ))}
          <button onClick={() => { scrollTo('calculator'); setOpen(false); }} className="mt-3 w-full rounded-full bg-brand py-2.5 font-semibold">Get a quote</button>
        </div>
      )}
    </header>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Hero  (+ a working tracking widget styled as a control-tower console)
   ════════════════════════════════════════════════════════════════════════ */

const TRACK_STEPS = ['Order placed', 'Picked up', 'In transit', 'At local hub', 'Out for delivery'];

function Hero() {
  const [tn, setTn] = useState('');
  const [track, setTrack] = useState(null);
  const doTrack = () => {
    if (!tn.trim()) return;
    // deterministic demo progress from the tracking number
    const step = (tn.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % TRACK_STEPS.length);
    setTrack(step);
  };
  return (
    <section id="top" className="yard text-white relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pt-32 pb-16 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <span style={{ animation: 'fadeIn .6s both' }} className="tag inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-white/80">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" style={{ animation: 'pulse2 2s infinite' }} /> Trusted by 12,000+ businesses
          </span>
          <h1 style={{ animation: 'fadeUp .7s .05s both' }} className="mt-6 font-display font-bold text-[2.6rem] sm:text-[3.4rem] leading-[1.03] tracking-tight text-white">
            Move your freight <span className="text-brand">smarter,</span><br className="hidden sm:block" /> not harder.
          </h1>
          <p style={{ animation: 'fadeUp .7s .12s both' }} className="mt-5 text-white/65 text-lg max-w-md leading-relaxed">
            Air, ocean, road and last-mile delivery on one platform. Get an instant quote and track every shipment in real time.
          </p>
          <div style={{ animation: 'fadeUp .7s .2s both' }} className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollTo('calculator')} className="rounded-full bg-brand text-white font-semibold px-7 py-3.5 hover:bg-brand-dark active:scale-[.98] transition">Calculate shipping cost</button>
            <button onClick={() => scrollTo('services')} className="rounded-full border border-white/20 px-7 py-3.5 font-semibold hover:bg-white/[0.06] transition">Our services</button>
          </div>
        </div>

        {/* tracking console */}
        <div style={{ animation: 'fadeUp .7s .25s both' }} className="rounded-2xl border border-white/[0.09] bg-deck/90 backdrop-blur p-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2.5 font-display font-semibold text-white text-[15px]">
              <Icon name="radar" className="w-[18px] h-[18px] text-brand" /> Track your shipment
            </h3>
            <span className="tag text-white/40">Live</span>
          </div>
          <div className="mt-4 flex gap-2">
            <input value={tn} onChange={(e) => setTn(e.target.value)} placeholder="Tracking no. e.g. CL-48213"
              className="w-full rounded-xl bg-white/[0.05] border border-white/10 focus:border-brand/60 outline-none px-3.5 py-2.5 text-sm font-mono placeholder:text-white/30 transition"
              onKeyDown={(e) => e.key === 'Enter' && doTrack()} />
            <button onClick={doTrack} className="rounded-xl bg-brand text-white font-semibold px-5 shrink-0 hover:bg-brand-dark transition">Track</button>
          </div>
          {track === null ? (
            <p className="mt-4 font-mono text-[11px] text-white/35 leading-relaxed">Demo: type anything and hit Track to see a live status timeline.</p>
          ) : (
            <ol className="mt-5 space-y-3.5">
              {TRACK_STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className={`grid place-items-center w-6 h-6 rounded-full text-[11px] font-mono ${i < track ? 'bg-brand/20 text-brand' : i === track ? 'bg-brand text-white' : 'bg-white/[0.06] text-white/30'}`}>
                    {i < track ? <Icon name="check" className="w-3 h-3" /> : i + 1}
                  </span>
                  <span className={`text-sm ${i <= track ? 'text-white font-medium' : 'text-white/35'}`}>{s}</span>
                  {i === track && <span className="ml-auto tag text-brand" style={{ animation: 'pulse2 1.6s infinite' }}>Current</span>}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      {/* animated route line */}
      <svg className="relative z-0 w-full h-10 block" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden>
        <path d="M0 20 H1200" stroke="rgba(255,255,255,.14)" strokeWidth="1.5" strokeDasharray="8 10" style={{ animation: 'dashmove 1.6s linear infinite' }} />
        <circle r="3.5" fill="#e8551c">
          <animateMotion dur="8s" repeatCount="indefinite" path="M0 20 H1200" />
        </circle>
      </svg>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Stats bar
   ════════════════════════════════════════════════════════════════════════ */

function Stats() {
  return (
    <section className="bg-ink text-white border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-5 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x md:divide-white/[0.07]">
        {STATS.map((s) => (
          <div key={s.l} className="text-center">
            <div className="font-display font-bold text-3xl md:text-[2.5rem] text-white num tracking-tight">{s.n}</div>
            <div className="tag text-white/45 mt-2">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Services
   ════════════════════════════════════════════════════════════════════════ */

function Services() {
  const ref = useReveal();
  return (
    <section id="services" ref={ref} className="mx-auto max-w-6xl px-5 py-24">
      <div className="max-w-xl">
        <p className="reveal tag text-brand">What we do</p>
        <h2 className="reveal text-3xl md:text-[2.6rem] font-bold mt-3 leading-tight">End-to-end logistics, handled.</h2>
        <p className="reveal text-steel mt-4 leading-relaxed">One partner for every leg of your supply chain, from first mile to final delivery.</p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <div key={s.name} className="reveal card p-7 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(14,20,32,.28)] transition group">
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand-tint text-brand group-hover:bg-brand group-hover:text-white transition">
              <Icon name={s.icon} className="w-[22px] h-[22px]" />
            </span>
            <h3 className="font-display font-semibold text-lg mt-5">{s.name}</h3>
            <p className="text-steel text-sm mt-2 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Shipment Cost Calculator: the centerpiece. Output styled as a waybill.
   ════════════════════════════════════════════════════════════════════════ */

function Calculator() {
  const [mode, setMode] = useState('road');
  const [route, setRoute] = useState('national');
  const [weight, setWeight] = useState(10);
  const [dims, setDims] = useState({ l: 40, w: 30, h: 25 });
  const [insured, setInsured] = useState(false);

  const quote = useMemo(() => {
    const m = MODES[mode], r = ROUTES[route];
    const volumetric = (dims.l * dims.w * dims.h) / 5000;          // industry 5000 divisor
    const chargeable = Math.max(Number(weight) || 0, volumetric);
    const freight = chargeable * m.perKg * r.mult;
    const fuel = freight * 0.12;                                    // 12% fuel surcharge
    const insurance = insured ? Math.max(120, freight * 0.02) : 0;  // 2% optional
    const subtotal = m.handling + freight + fuel + insurance;
    const gst = subtotal * 0.18;
    return { volumetric, chargeable, handling: m.handling, freight, fuel, insurance, gst, total: subtotal + gst, eta: r.etaDays[mode] };
  }, [mode, route, weight, dims, insured]);

  const num = (v) => (v === '' ? '' : Math.max(0, Number(v)));
  const ref = `CL-QUO-${String(Math.round(quote.total)).padStart(5, '0').slice(-5)}`;

  return (
    <section id="calculator" className="bg-white border-y border-line">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="max-w-xl">
          <p className="tag text-brand">Instant quote</p>
          <h2 className="text-3xl md:text-[2.6rem] font-bold mt-3 leading-tight">Know your cost before you call anyone.</h2>
          <p className="text-steel mt-4 leading-relaxed">Real-time estimate, no sign-up. Adjust anything and the waybill updates live.</p>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-8 items-start">
          {/* inputs */}
          <div className="lg:col-span-3 card p-7 space-y-6 bg-paper">
            <div>
              <span className="label">Service mode</span>
              <div className="grid grid-cols-4 gap-2.5">
                {Object.entries(MODES).map(([k, m]) => (
                  <button key={k} onClick={() => setMode(k)}
                    className={`rounded-xl py-3.5 text-center border transition ${mode === k ? 'border-brand bg-brand-tint text-brand' : 'border-line bg-white text-steel hover:border-mist'}`}>
                    <Icon name={m.icon} className="w-6 h-6 mx-auto" />
                    <div className={`text-xs font-semibold mt-1.5 ${mode === k ? 'text-brand' : ''}`}>{m.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <span className="label">Route</span>
                <select className="input" value={route} onChange={(e) => setRoute(e.target.value)}>
                  {Object.entries(ROUTES).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}
                </select>
              </div>
              <div>
                <span className="label">Actual weight (kg)</span>
                <input type="number" min="0" className="input num" value={weight} onChange={(e) => setWeight(num(e.target.value))} />
              </div>
            </div>

            <div>
              <span className="label">Package dimensions (cm)</span>
              <div className="grid grid-cols-3 gap-3">
                {['l', 'w', 'h'].map((d) => (
                  <div key={d} className="relative">
                    <input type="number" min="0" className="input num" value={dims[d]}
                      onChange={(e) => setDims({ ...dims, [d]: num(e.target.value) })} />
                    <span className="absolute right-3 top-2.5 font-mono text-xs text-mist uppercase">{d}</span>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[11px] text-steel mt-2">Volumetric: <b className="text-ink">{quote.volumetric.toFixed(1)} kg</b> · chargeable: <b className="text-ink">{quote.chargeable.toFixed(1)} kg</b></p>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" checked={insured} onChange={(e) => setInsured(e.target.checked)} className="w-4 h-4 accent-brand" />
              <span className="text-sm text-ink">Add shipment insurance <span className="text-mist">(2% of freight, min ₹120)</span></span>
            </label>
          </div>

          {/* live waybill */}
          <div className="lg:col-span-2 card overflow-hidden">
            <div className="bg-ink text-white p-6 relative">
              <div className="flex items-center justify-between">
                <span className="tag text-white/45">Rate estimate</span>
                <span className="font-mono text-[11px] text-brand">{ref}</span>
              </div>
              <div className="font-display font-bold text-[2.6rem] leading-tight mt-2 num">{inr(quote.total)}</div>
              <p className="mt-2 font-mono text-[11px] text-white/55 uppercase tracking-wider flex items-center gap-2">
                <Icon name={MODES[mode].icon} className="w-3.5 h-3.5 text-brand" />
                {MODES[mode].label} · {ROUTES[route].label} · ETA {quote.eta} day(s)
              </p>
            </div>
            <div className="perf h-3 -mt-1.5 relative z-10" />
            <div className="px-6 pb-6 pt-2 space-y-2 text-sm">
              <Line k="Handling fee" v={inr(quote.handling)} />
              <Line k="Freight charge" v={inr(quote.freight)} />
              <Line k="Fuel surcharge (12%)" v={inr(quote.fuel)} />
              {insured && <Line k="Insurance" v={inr(quote.insurance)} />}
              <Line k="GST (18%)" v={inr(quote.gst)} />
              <div className="border-t border-line pt-2.5 flex justify-between font-display font-bold text-base text-ink">
                <span>Total</span><span className="num">{inr(quote.total)}</span>
              </div>
              <button onClick={() => scrollTo('contact')} className="mt-3 w-full rounded-xl bg-brand text-white font-semibold py-3.5 hover:bg-brand-dark active:scale-[.99] transition">Book this shipment</button>
              <p className="text-center font-mono text-[10px] text-mist pt-1">Indicative estimate · final quote confirmed on booking</p>
              <div className="barcode opacity-80 mt-2" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const Line = ({ k, v }) => (
  <div className="flex justify-between text-steel"><span>{k}</span><span className="font-semibold text-ink num">{v}</span></div>
);

/* ════════════════════════════════════════════════════════════════════════
   About / Why us
   ════════════════════════════════════════════════════════════════════════ */

function About() {
  const ref = useReveal();
  const points = [
    ['eye', 'Real-time visibility', 'Track every shipment with live GPS and proactive alerts.'],
    ['coins', 'Transparent pricing', 'No hidden fees. What the calculator shows is what you pay.'],
    ['headset', 'Dedicated support', 'A real account manager, reachable 24/7, not a chatbot.'],
    ['leaf', 'Greener routes', 'Optimised loads and consolidation to cut emissions and cost.'],
  ];
  return (
    <section id="about" ref={ref} className="mx-auto max-w-6xl px-5 py-24 grid md:grid-cols-2 gap-14 items-center">
      <div>
        <p className="reveal tag text-brand">About CargoLink</p>
        <h2 className="reveal text-3xl md:text-[2.6rem] font-bold mt-3 leading-tight">Logistics built for modern businesses.</h2>
        <p className="reveal text-steel mt-5 leading-relaxed">
          For over a decade, CargoLink has helped businesses of every size move goods reliably across the globe.
          We combine a vetted carrier network with clean technology so you spend less time chasing shipments and
          more time growing your business.
        </p>
        <div className="reveal mt-7 flex gap-3">
          <button onClick={() => scrollTo('contact')} className="rounded-full bg-ink text-white font-semibold px-7 py-3 hover:bg-deck transition">Talk to us</button>
          <button onClick={() => scrollTo('calculator')} className="rounded-full border border-line px-7 py-3 font-semibold text-ink hover:bg-white transition">Get a quote</button>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {points.map(([i, t, d]) => (
          <div key={t} className="reveal card p-6">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-brand-tint text-brand">
              <Icon name={i} className="w-5 h-5" />
            </span>
            <h3 className="font-display font-semibold mt-4">{t}</h3>
            <p className="text-steel text-sm mt-1.5 leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Contact / Lead form  (with validation)
   ════════════════════════════════════════════════════════════════════════ */

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (form.message.trim().length < 10) e.message = 'Tell us a bit more (10+ characters)';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    // Demo: in production this POSTs to the Express API and stores in MongoDB Atlas.
    setSent(true);
  };

  const field = (key, label, type = 'text', extra = {}) => (
    <div>
      <span className="label">{label}</span>
      <input type={type} className={`input ${errors[key] ? 'border-danger ring-2 ring-danger/20' : ''}`}
        value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} {...extra} />
      {errors[key] && <p className="text-xs text-danger mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <section id="contact" className="yard text-white">
      <div className="mx-auto max-w-6xl px-5 py-24 grid md:grid-cols-2 gap-14">
        <div>
          <p className="tag text-brand">Get in touch</p>
          <h2 className="text-3xl md:text-[2.6rem] font-bold mt-3 leading-tight text-white">Let's move something together.</h2>
          <p className="text-white/60 mt-5 leading-relaxed">Tell us about your shipment and our team will get back within one business hour.</p>
          <div className="mt-9 space-y-4 text-sm">
            <a href="tel:+919000000000" className="flex items-center gap-3 text-white/75 hover:text-brand transition"><Icon name="phone" className="w-4.5 h-4.5 w-[18px] h-[18px] text-brand" /> <span className="font-mono">+91 90000 00000</span></a>
            <a href="mailto:hello@cargolink.example" className="flex items-center gap-3 text-white/75 hover:text-brand transition"><Icon name="mail" className="w-[18px] h-[18px] text-brand" /> <span className="font-mono">hello@cargolink.example</span></a>
            <p className="flex items-center gap-3 text-white/75"><Icon name="pin" className="w-[18px] h-[18px] text-brand" /> <span>Logistics Park, Industrial Area, India</span></p>
          </div>
        </div>

        <div className="card bg-white text-ink p-7">
          {sent ? (
            <div className="text-center py-10" style={{ animation: 'fadeUp .5s both' }}>
              <div className="w-16 h-16 rounded-full bg-good text-white grid place-items-center mx-auto"><Icon name="check" className="w-8 h-8" /></div>
              <h3 className="text-xl font-bold mt-5">Thank you, {form.name.split(' ')[0]}!</h3>
              <p className="text-steel text-sm mt-2 leading-relaxed">Your inquiry is in. In production this is saved to MongoDB Atlas and our team is notified instantly.</p>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', message: '' }); }}
                className="mt-6 rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:bg-paper transition">Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              {field('name', 'Full name')}
              <div className="grid sm:grid-cols-2 gap-4">
                {field('email', 'Email', 'email')}
                {field('phone', 'Phone', 'tel')}
              </div>
              <div>
                <span className="label">Shipment details</span>
                <textarea rows="4" className={`input ${errors.message ? 'border-danger ring-2 ring-danger/20' : ''}`}
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you shipping, from where to where?" />
                {errors.message && <p className="text-xs text-danger mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full rounded-xl bg-brand text-white font-bold py-3.5 hover:bg-brand-dark active:scale-[.99] transition">Send inquiry</button>
              <p className="text-center font-mono text-[10px] text-mist">Validated client-side now; server-side sanitisation + rate limiting in production.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Footer
   ════════════════════════════════════════════════════════════════════════ */

function Footer() {
  return (
    <footer className="bg-ink text-white/55 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2.5 text-white font-display font-bold"><Mark className="w-8 h-8" /> CargoLink Logistics</div>
        <p className="font-mono text-xs">© {new Date().getFullYear()} CargoLink Logistics. All rights reserved.</p>
        <div className="flex gap-5">
          <button onClick={() => scrollTo('services')} className="tag hover:text-white transition">Services</button>
          <button onClick={() => scrollTo('about')} className="tag hover:text-white transition">About</button>
          <button onClick={() => scrollTo('contact')} className="tag hover:text-white transition">Contact</button>
        </div>
      </div>
    </footer>
  );
}

/* ════════════════════════════════════════════════════════════════════════ */

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Calculator />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
