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
    <header className={`fixed inset-x-0 top-0 z-50 transition ${solid ? 'bg-ink/90 backdrop-blur shadow-lg' : 'bg-transparent'}`}>
      <nav className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between text-white">
        <a href="#top" className="flex items-center gap-2 font-extrabold text-lg">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand">🚚</span> CargoLink
        </a>
        <div className="hidden md:flex items-center gap-7 text-sm font-medium">
          {links.map(([t, id]) => (
            <button key={id} onClick={() => scrollTo(id)} className="text-white/80 hover:text-white transition">{t}</button>
          ))}
          <button onClick={() => scrollTo('calculator')} className="rounded-full bg-brand hover:bg-brand-dark px-4 py-2 font-semibold transition">Get a Quote</button>
        </div>
        <button className="md:hidden text-2xl" onClick={() => setOpen((o) => !o)} aria-label="Menu">{open ? '✕' : '☰'}</button>
      </nav>
      {open && (
        <div className="md:hidden bg-ink/95 backdrop-blur px-5 pb-4 text-white">
          {links.map(([t, id]) => (
            <button key={id} onClick={() => { scrollTo(id); setOpen(false); }} className="block w-full text-left py-2.5 border-b border-white/10">{t}</button>
          ))}
          <button onClick={() => { scrollTo('calculator'); setOpen(false); }} className="mt-3 w-full rounded-full bg-brand py-2.5 font-semibold">Get a Quote</button>
        </div>
      )}
    </header>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Hero  (+ a working tracking widget)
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
    <section id="top" className="mesh text-white relative overflow-hidden">
      <div className="absolute text-[10rem] opacity-10 floaty top-24 right-6 select-none" aria-hidden>🌍</div>
      <div className="mx-auto max-w-6xl px-5 pt-28 pb-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span style={{ animation: 'fadeIn .6s both' }} className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-3 py-1.5 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Trusted by 12,000+ businesses
          </span>
          <h1 style={{ animation: 'fadeUp .7s .05s both' }} className="mt-5 text-4xl sm:text-5xl font-extrabold leading-[1.05]">
            Move your freight <span className="text-accent">smarter,</span> not harder.
          </h1>
          <p style={{ animation: 'fadeUp .7s .12s both' }} className="mt-4 text-white/80 text-lg max-w-md">
            Air, ocean, road and last-mile delivery on one platform. Get an instant quote and track every shipment in real time.
          </p>
          <div style={{ animation: 'fadeUp .7s .2s both' }} className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => scrollTo('calculator')} className="rounded-full bg-accent text-ink font-bold px-6 py-3.5 hover:brightness-105 active:scale-95 transition shadow-xl">Calculate Shipping Cost</button>
            <button onClick={() => scrollTo('services')} className="rounded-full bg-white/10 ring-1 ring-white/25 px-6 py-3.5 font-semibold hover:bg-white/20 transition">Our Services</button>
          </div>
        </div>

        {/* tracking card */}
        <div style={{ animation: 'fadeUp .7s .25s both' }} className="card bg-white/95 text-ink p-5">
          <h3 className="font-bold flex items-center gap-2">📍 Track your shipment</h3>
          <div className="mt-3 flex gap-2">
            <input value={tn} onChange={(e) => setTn(e.target.value)} placeholder="Enter tracking number e.g. CL-48213"
              className="input" onKeyDown={(e) => e.key === 'Enter' && doTrack()} />
            <button onClick={doTrack} className="rounded-xl bg-brand text-white font-semibold px-4 shrink-0 hover:bg-brand-dark transition">Track</button>
          </div>
          {track === null ? (
            <p className="mt-3 text-xs text-slate-400">Demo: type anything and hit Track to see a live status timeline.</p>
          ) : (
            <ol className="mt-4 space-y-3">
              {TRACK_STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className={`grid place-items-center w-6 h-6 rounded-full text-[11px] ${i <= track ? 'bg-brand text-white' : 'bg-slate-200 text-slate-400'}`}>{i < track ? '✓' : i + 1}</span>
                  <span className={`text-sm ${i <= track ? 'font-semibold' : 'text-slate-400'}`}>{s}</span>
                  {i === track && <span className="ml-auto text-[11px] text-brand font-semibold animate-pulse">Current</span>}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      {/* moving-truck route strip */}
      <div className="relative h-8 border-t border-white/10">
        <span className="absolute top-0 text-xl" style={{ animation: 'truck 9s linear infinite' }}>🚚</span>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Stats bar
   ════════════════════════════════════════════════════════════════════════ */

function Stats() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {STATS.map((s) => (
          <div key={s.l} className="text-center">
            <div className="text-3xl md:text-4xl font-extrabold text-accent">{s.n}</div>
            <div className="text-sm text-white/70 mt-1">{s.l}</div>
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
    <section id="services" ref={ref} className="mx-auto max-w-6xl px-5 py-20">
      <div className="text-center max-w-xl mx-auto">
        <p className="reveal text-brand font-bold text-sm tracking-wide uppercase">What we do</p>
        <h2 className="reveal text-3xl md:text-4xl font-extrabold mt-2">End-to-end logistics, handled</h2>
        <p className="reveal text-slate-500 mt-3">One partner for every leg of your supply chain, from first mile to final delivery.</p>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s) => (
          <div key={s.name} className="reveal card p-6 hover:-translate-y-1 transition group">
            <div className="text-4xl mb-3 group-hover:scale-110 transition">{s.icon}</div>
            <h3 className="font-bold text-lg">{s.name}</h3>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Shipment Cost Calculator  — the centerpiece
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

  return (
    <section id="calculator" className="bg-slate-50 border-y border-slate-100">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-brand font-bold text-sm tracking-wide uppercase">Instant quote</p>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2">Shipment Cost Calculator</h2>
          <p className="text-slate-500 mt-3">Real-time estimate. No sign-up. Adjust anything and the price updates live.</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-5 gap-6 items-start">
          {/* inputs */}
          <div className="lg:col-span-3 card p-6 space-y-5">
            <div>
              <span className="label">Service mode</span>
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(MODES).map(([k, m]) => (
                  <button key={k} onClick={() => setMode(k)}
                    className={`rounded-xl py-3 text-center ring-1 transition ${mode === k ? 'ring-brand bg-brand/5' : 'ring-slate-200 hover:ring-slate-300'}`}>
                    <div className="text-2xl">{m.icon}</div>
                    <div className={`text-xs font-semibold mt-1 ${mode === k ? 'text-brand' : 'text-slate-600'}`}>{m.label}</div>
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
                <input type="number" min="0" className="input" value={weight} onChange={(e) => setWeight(num(e.target.value))} />
              </div>
            </div>

            <div>
              <span className="label">Package dimensions (cm)</span>
              <div className="grid grid-cols-3 gap-3">
                {['l', 'w', 'h'].map((d) => (
                  <div key={d} className="relative">
                    <input type="number" min="0" className="input" value={dims[d]}
                      onChange={(e) => setDims({ ...dims, [d]: num(e.target.value) })} />
                    <span className="absolute right-3 top-2.5 text-xs text-slate-400 uppercase">{d}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-1.5">Volumetric weight: <b>{quote.volumetric.toFixed(1)} kg</b> · chargeable weight: <b>{quote.chargeable.toFixed(1)} kg</b></p>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" checked={insured} onChange={(e) => setInsured(e.target.checked)} className="w-4 h-4 accent-brand" />
              <span className="text-sm">Add shipment insurance <span className="text-slate-400">(2% of freight, min ₹120)</span></span>
            </label>
          </div>

          {/* live result */}
          <div className="lg:col-span-2 card overflow-hidden">
            <div className={`bg-gradient-to-br ${MODES[mode].tint} text-white p-6`}>
              <p className="text-white/80 text-sm">Estimated total</p>
              <div className="text-4xl font-extrabold mt-1">{inr(quote.total)}</div>
              <p className="text-white/85 text-sm mt-2">{MODES[mode].icon} {MODES[mode].label} · {ROUTES[route].label} · ETA {quote.eta} day(s)</p>
            </div>
            <div className="p-6 space-y-2 text-sm">
              <Line k="Handling fee" v={inr(quote.handling)} />
              <Line k="Freight charge" v={inr(quote.freight)} />
              <Line k="Fuel surcharge (12%)" v={inr(quote.fuel)} />
              {insured && <Line k="Insurance" v={inr(quote.insurance)} />}
              <Line k="GST (18%)" v={inr(quote.gst)} />
              <div className="border-t border-slate-100 pt-2 flex justify-between font-extrabold text-base">
                <span>Total</span><span>{inr(quote.total)}</span>
              </div>
              <button onClick={() => scrollTo('contact')} className="mt-3 w-full rounded-xl bg-ink text-white font-semibold py-3 hover:bg-navy transition">Book this shipment</button>
              <p className="text-center text-[11px] text-slate-400">Indicative estimate · final quote confirmed on booking</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const Line = ({ k, v }) => (
  <div className="flex justify-between text-slate-600"><span>{k}</span><span className="font-semibold text-ink">{v}</span></div>
);

/* ════════════════════════════════════════════════════════════════════════
   About / Why us
   ════════════════════════════════════════════════════════════════════════ */

function About() {
  const ref = useReveal();
  const points = [
    ['🛰️', 'Real-time visibility', 'Track every shipment with live GPS and proactive alerts.'],
    ['💰', 'Transparent pricing', 'No hidden fees. What the calculator shows is what you pay.'],
    ['🤝', 'Dedicated support', 'A real account manager, reachable 24/7, not a chatbot.'],
    ['🌱', 'Greener routes', 'Optimised loads and consolidation to cut emissions and cost.'],
  ];
  return (
    <section id="about" ref={ref} className="mx-auto max-w-6xl px-5 py-20 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <p className="reveal text-brand font-bold text-sm tracking-wide uppercase">About CargoLink</p>
        <h2 className="reveal text-3xl md:text-4xl font-extrabold mt-2">Logistics built for modern businesses</h2>
        <p className="reveal text-slate-500 mt-4 leading-relaxed">
          For over a decade, CargoLink has helped businesses of every size move goods reliably across the globe.
          We combine a vetted carrier network with clean technology so you spend less time chasing shipments and
          more time growing your business.
        </p>
        <div className="reveal mt-6 flex gap-3">
          <button onClick={() => scrollTo('contact')} className="rounded-full bg-brand text-white font-semibold px-6 py-3 hover:bg-brand-dark transition">Talk to us</button>
          <button onClick={() => scrollTo('calculator')} className="rounded-full ring-1 ring-slate-300 px-6 py-3 font-semibold hover:bg-slate-50 transition">Get a quote</button>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {points.map(([i, t, d]) => (
          <div key={t} className="reveal card p-5">
            <div className="text-3xl">{i}</div>
            <h3 className="font-bold mt-2">{t}</h3>
            <p className="text-slate-500 text-sm mt-1">{d}</p>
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
      <input type={type} className={`input ${errors[key] ? 'ring-red-400 ring-2' : ''}`}
        value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} {...extra} />
      {errors[key] && <p className="text-xs text-red-500 mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <section id="contact" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-accent font-bold text-sm tracking-wide uppercase">Get in touch</p>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2">Let's move something together</h2>
          <p className="text-white/70 mt-4 leading-relaxed">Tell us about your shipment and our team will get back within one business hour.</p>
          <div className="mt-8 space-y-4 text-sm">
            <a href="tel:+919000000000" className="flex items-center gap-3 hover:text-accent transition">📞 <span>+91 90000 00000</span></a>
            <a href="mailto:hello@cargolink.example" className="flex items-center gap-3 hover:text-accent transition">✉️ <span>hello@cargolink.example</span></a>
            <p className="flex items-center gap-3">📍 <span>Logistics Park, Industrial Area, India</span></p>
          </div>
        </div>

        <div className="card bg-white text-ink p-6">
          {sent ? (
            <div className="text-center py-10" style={{ animation: 'fadeUp .5s both' }}>
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-white text-3xl grid place-items-center mx-auto">✓</div>
              <h3 className="text-xl font-extrabold mt-4">Thank you, {form.name.split(' ')[0]}!</h3>
              <p className="text-slate-500 text-sm mt-2">Your inquiry is in. In production this is saved to MongoDB Atlas and our team is notified instantly.</p>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', message: '' }); }}
                className="mt-5 rounded-full ring-1 ring-slate-300 px-5 py-2 text-sm font-semibold hover:bg-slate-50">Send another</button>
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
                <textarea rows="4" className={`input ${errors.message ? 'ring-red-400 ring-2' : ''}`}
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you shipping, from where to where?" />
                {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full rounded-xl bg-brand text-white font-bold py-3.5 hover:bg-brand-dark active:scale-[.99] transition">Send inquiry</button>
              <p className="text-center text-[11px] text-slate-400">Validated client-side now; server-side sanitisation + rate limiting in production.</p>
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
    <footer className="bg-navy text-white/70">
      <div className="mx-auto max-w-6xl px-5 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2 text-white font-bold"><span className="grid place-items-center w-8 h-8 rounded-lg bg-brand">🚚</span> CargoLink Logistics</div>
        <p>© {new Date().getFullYear()} CargoLink Logistics. All rights reserved.</p>
        <div className="flex gap-4">
          <button onClick={() => scrollTo('services')} className="hover:text-white">Services</button>
          <button onClick={() => scrollTo('about')} className="hover:text-white">About</button>
          <button onClick={() => scrollTo('contact')} className="hover:text-white">Contact</button>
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
