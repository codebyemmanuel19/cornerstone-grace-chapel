import { useState, useEffect, useMemo } from 'react';
import { CHURCH, SERVICES, SERMONS, MINISTRIES, GIVE_TYPES, AMOUNTS, FAQ, buildEvents } from './data.js';

const NGN = '\u20A6';
const wa = (text) => 'https://wa.me/' + CHURCH.whatsapp + '?text=' + encodeURIComponent(text);
const money = (n) => NGN + Number(n).toLocaleString('en-NG');
const fmtDate = (d, opts) => new Date(d).toLocaleDateString('en-GB', opts);
const fmtTime = (d) => new Date(d).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

const ICONS = {
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
  clock: <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
  pin: <><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
  play: <path d="M8 5v14l11-7z" fill="currentColor"/>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>,
  users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
  music: <><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>,
  smile: <><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></>,
  globe: <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></>,
  flame: <path d="M12 2c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1.5 2 2 2 0-3-1-5 1-8z"/>,
  check: <path d="M20 6L9 17l-5-5"/>,
  copy: <><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></>,
  close: <path d="M18 6L6 18M6 6l12 12"/>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>,
};

function Ico({ n, size = 22 }) {
  return (
    <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[n]}</svg>
  );
}

function Logo({ light }) {
  return (
    <a className={'logo' + (light ? ' light' : '')} href="#home" aria-label={CHURCH.name}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="13" y="3" width="6" height="26" rx="2" fill="#C9A24B"/>
        <rect x="6" y="10" width="20" height="6" rx="2" fill="#C9A24B"/>
      </svg>
      <span>Cornerstone<b>Grace Chapel</b></span>
    </a>
  );
}

function nextService() {
  const now = new Date();
  const t = new Date(now);
  t.setHours(10, 30, 0, 0);
  const add = (7 - now.getDay()) % 7;
  t.setDate(now.getDate() + add);
  if (add === 0 && now.getTime() >= t.getTime()) {
    if (now.getTime() < t.getTime() + 2 * 3600 * 1000) return { live: true, t };
    t.setDate(t.getDate() + 7);
  }
  return { live: false, t };
}

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const { live, t } = nextService();
  const diff = Math.max(0, t.getTime() - now);
  return {
    live,
    d: Math.floor(diff / 86400000),
    h: Math.floor(diff / 3600000) % 24,
    m: Math.floor(diff / 60000) % 60,
    s: Math.floor(diff / 1000) % 60,
  };
}

const pad = (n) => String(n).padStart(2, '0');

function Countdown() {
  const c = useCountdown();
  if (c.live) {
    return <div className="live-now"><span className="dot"></span> We are live right now</div>;
  }
  const box = (v, l) => (<div className="cbox"><b>{pad(v)}</b><span>{l}</span></div>);
  return (
    <div className="countdown" aria-label="Time until next celebration service">
      {box(c.d, 'Days')}{box(c.h, 'Hours')}{box(c.m, 'Mins')}{box(c.s, 'Secs')}
    </div>
  );
}

function Reveal({ children, className = '' }) {
  return <div className={'reveal ' + className}>{children}</div>;
}

function SectionHead({ eyebrow, title, text, light }) {
  return (
    <div className={'shead' + (light ? ' light' : '')}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function SermonModal({ s, onClose }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={s.title} onClick={onClose}>
      <div className="mbox" onClick={(e) => e.stopPropagation()}>
        <button className="mclose" onClick={onClose} aria-label="Close"><Ico n="close" /></button>
        <div className="mvideo">
          {s.video ? <iframe src={s.video} title={s.title} allowFullScreen /> : (
            <div className="mph" style={s.img ? { backgroundImage: 'url(' + s.img + ')' } : undefined}><span className="bigplay"><Ico n="play" size={34} /></span><small>Your sermon video plays here</small></div>
          )}
        </div>
        <div className="mbody">
          <span className="tag">{s.series}</span>
          <h3>{s.title}</h3>
          <p>{s.speaker} &middot; {fmtDate(s.date, { day: 'numeric', month: 'long', year: 'numeric' })} &middot; {s.length}</p>
          <p className="scrip">{s.scripture}</p>
        </div>
      </div>
    </div>
  );
}

function Sermons() {
  const seriesList = ['All', ...Array.from(new Set(SERMONS.map((s) => s.series)))];
  const [series, setSeries] = useState('All');
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(null);
  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    return SERMONS.filter((s) => (series === 'All' || s.series === series) && (!k || (s.title + s.speaker + s.scripture).toLowerCase().includes(k)));
  }, [series, q]);
  const shown = all ? list : list.slice(0, 6);
  return (
    <section className="sec cream" id="sermons">
      <div className="wrap">
        <SectionHead eyebrow="Sermons" title="Hear the Word again" text="Missed a Sunday? Watch or revisit any message, any time." />
        <button className="feat" onClick={() => setOpen(SERMONS[0])} aria-label="Play the latest message">
          <img src="/church/sermons/latest.jpg" alt="" loading="lazy" />
          <span className="fshade"></span>
          <span className="fplay"><Ico n="play" size={34} /></span>
          <span className="ftxt">
            <span className="flabel">Latest message</span>
            <strong>{SERMONS[0].title}</strong>
            <small>{SERMONS[0].speaker} &middot; {SERMONS[0].scripture} &middot; {SERMONS[0].length}</small>
          </span>
        </button>
        <div className="toolbar">
          <div className="chips">
            {seriesList.map((x) => (
              <button key={x} className={'chip' + (series === x ? ' on' : '')} onClick={() => { setSeries(x); setAll(false); }}>{x}</button>
            ))}
          </div>
          <input className="search" type="search" placeholder="Search title, speaker or verse" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search sermons" />
        </div>
        {shown.length === 0 && <p className="empty">No sermon matches your search.</p>}
        <div className="sgrid">
          {shown.map((s, i) => (
            <button className="scard" key={s.id} onClick={() => setOpen(s)}>
              <div className={'sthumb g' + (SERMONS.indexOf(s) % 3) + (s.img ? ' hasimg' : '')} style={s.img ? { backgroundImage: 'url(' + s.img + ')' } : undefined}>
                <span className="sref">{s.scripture}</span>
                <span className="splay"><Ico n="play" size={22} /></span>
                <span className="slen">{s.length}</span>
              </div>
              <div className="sinfo">
                <span className="tag">{s.series}</span>
                <h3>{s.title}</h3>
                <p>{s.speaker} &middot; {fmtDate(s.date, { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
            </button>
          ))}
        </div>
        {!all && list.length > 6 && (
          <div className="center"><button className="btn ghost dark" onClick={() => setAll(true)}>Show all messages</button></div>
        )}
      </div>
      {open && <SermonModal s={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function downloadIcs(e) {
  const f = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const text = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cornerstone Grace Chapel//EN', 'BEGIN:VEVENT',
    'UID:' + e.id + '@cornerstone-demo', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(e.start), 'DTEND:' + f(e.end),
    'SUMMARY:' + e.title, 'LOCATION:' + CHURCH.address, 'DESCRIPTION:' + e.desc, 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url; a.download = e.id + '.ics';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Events() {
  const events = useMemo(() => buildEvents(), []);
  return (
    <section className="sec navy" id="events">
      <div className="wrap">
        <SectionHead light eyebrow="Events" title="What is coming up" text="Plan ahead and bring someone with you." />
        <div className="elist">
          {events.map((e) => (
            <article className="ecard" key={e.id}>
              <div className="edate"><b>{fmtDate(e.start, { day: 'numeric' })}</b><span>{fmtDate(e.start, { month: 'short' })}</span></div>
              <div className="ebody">
                <span className="tag gold">{e.tag}</span>
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
                <div className="emeta">
                  <span><Ico n="clock" size={16} /> {fmtDate(e.start, { weekday: 'long' })}, {fmtTime(e.start)}</span>
                  <span><Ico n="pin" size={16} /> {e.place}</span>
                </div>
              </div>
              <div className="eact">
                <a className="btn gold sm" href={wa('Hello, I would like to register for ' + e.title + '.')} target="_blank" rel="noreferrer">Register</a>
                <button className="btn ghost sm" onClick={() => downloadIcs(e)}><Ico n="calendar" size={16} /> Add to calendar</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Give() {
  const [type, setType] = useState('Tithe');
  const [amt, setAmt] = useState(10000);
  const [custom, setCustom] = useState('');
  const [copied, setCopied] = useState('');
  const value = custom ? Number(custom.replace(/\D/g, '')) : amt;
  const ref = type + ' - ' + (value ? money(value) : '');
  const copy = async (label, text) => {
    try { await navigator.clipboard.writeText(text); } catch (e) { /* ignore */ }
    setCopied(label);
    setTimeout(() => setCopied(''), 1600);
  };
  const rows = [
    ['Account name', 'Cornerstone Grace Chapel (demo)'],
    ['Bank', 'Sample Bank'],
    ['Account number', '0000000000'],
    ['Narration', ref],
  ];
  return (
    <section className="sec cream" id="give">
      <div className="wrap giveGrid">
        <div>
          <SectionHead eyebrow="Give" title="Give cheerfully" text="Your giving helps us feed families, support the work of the ministry and reach more people with the gospel." />
          <p className="verse">&ldquo;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo; <b>2 Corinthians 9:7</b></p>
        </div>
        <div className="gcard">
          <div className="chips">
            {GIVE_TYPES.map((x) => (
              <button key={x} className={'chip' + (type === x ? ' on' : '')} onClick={() => setType(x)}>{x}</button>
            ))}
          </div>
          <div className="amts">
            {AMOUNTS.map((a) => (
              <button key={a} className={'amt' + (!custom && amt === a ? ' on' : '')} onClick={() => { setAmt(a); setCustom(''); }}>{money(a)}</button>
            ))}
          </div>
          <label className="field">
            <span>Or enter an amount</span>
            <input inputMode="numeric" placeholder={NGN + ' 0'} value={custom} onChange={(e) => setCustom(e.target.value.replace(/[^\d]/g, ''))} />
          </label>
          <div className="bank">
            {rows.map(([l, v]) => (
              <div className="brow" key={l}>
                <div><small>{l}</small><b>{v}</b></div>
                {l !== 'Account name' && l !== 'Bank' && (
                  <button className="copybtn" onClick={() => copy(l, v)} aria-label={'Copy ' + l}>
                    <Ico n={copied === l ? 'check' : 'copy'} size={16} /> {copied === l ? 'Copied' : 'Copy'}
                  </button>
                )}
              </div>
            ))}
          </div>
          <p className="demo-note">Demo only. No real money. A real church site connects its own bank account or Paystack or Flutterwave for card payments.</p>
        </div>
      </div>
    </section>
  );
}

function Prayer() {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [priv, setPriv] = useState(true);
  const [err, setErr] = useState('');
  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) { setErr('Please write your prayer request.'); return; }
    setErr('');
    const msg = 'Prayer request' + (name.trim() ? ' from ' + name.trim() : '') + (priv ? ' (please keep private)' : '') + ':\n' + text.trim();
    window.open(wa(msg), '_blank', 'noopener');
  };
  return (
    <section className="sec navy2" id="prayer">
      <div className="wrap narrow">
        <SectionHead light eyebrow="Prayer" title="How can we pray for you?" text="Share your need. Our prayer team will stand with you." />
        <form className="form dark" onSubmit={send} noValidate>
          <label className="field"><span>Your name (optional)</span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></label>
          <label className="field"><span>Prayer request</span><textarea rows="4" value={text} onChange={(e) => setText(e.target.value)} placeholder="Tell us what to pray about" /></label>
          <label className="check"><input type="checkbox" checked={priv} onChange={(e) => setPriv(e.target.checked)} /> Keep this request private to the prayer team</label>
          {err && <p className="err">{err}</p>}
          <button className="btn gold" type="submit">Send prayer request on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}

function Visit() {
  const [f, setF] = useState({ name: '', phone: '', service: SERVICES[1].day + ' ' + SERVICES[1].time, people: '1' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    if (!f.name.trim()) { setErr('Please enter your name.'); return; }
    if (f.phone.replace(/\D/g, '').length < 10) { setErr('Please enter a valid phone number.'); return; }
    setErr('');
    window.open(wa('Hello, I am ' + f.name.trim() + '. I plan to visit on ' + f.service + ' with ' + f.people + ' person(s). My number is ' + f.phone.trim() + '.'), '_blank', 'noopener');
  };
  return (
    <section className="sec cream" id="visit">
      <div className="wrap">
        <SectionHead eyebrow="Plan a visit" title="We saved you a seat" text="Tell us when you are coming and our welcome team will look out for you." />
        <div className="visitGrid">
          <div className="times">
            {SERVICES.map((s) => (
              <div className="trow" key={s.day + s.name}>
                <div className="tday">{s.day}</div>
                <div><b>{s.name}</b><p>{s.note}</p></div>
                <div className="ttime">{s.time}</div>
              </div>
            ))}
            <div className="addr"><Ico n="pin" /><div><b>{CHURCH.address}</b><p>{CHURCH.city}</p></div></div>
          </div>
          <form className="form" onSubmit={send} noValidate>
            <label className="field"><span>Your name</span><input value={f.name} onChange={set('name')} placeholder="Full name" /></label>
            <label className="field"><span>Phone number</span><input inputMode="tel" value={f.phone} onChange={set('phone')} placeholder="0803 000 0000" /></label>
            <div className="two">
              <label className="field"><span>Which service?</span>
                <select value={f.service} onChange={set('service')}>
                  {SERVICES.map((s) => { const v = s.day + ' ' + s.time; return <option key={v} value={v}>{s.day}, {s.time}</option>; })}
                </select>
              </label>
              <label className="field"><span>People coming</span>
                <select value={f.people} onChange={set('people')}>
                  {['1', '2', '3', '4', '5+'].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
            </div>
            {err && <p className="err">{err}</p>}
            <button className="btn navybtn" type="submit">Let us know on WhatsApp</button>
          </form>
        </div>
        <div className="faq">
          <h3>New here? Quick answers</h3>
          {FAQ.map((x) => (
            <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    onScroll();
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return () => window.removeEventListener('scroll', onScroll); }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  const links = [['Visit', '#visit'], ['Sermons', '#sermons'], ['Events', '#events'], ['Ministries', '#ministries'], ['Give', '#give'], ['Contact', '#contact']];

  return (
    <>
      <header className={'nav' + (scrolled ? ' scrolled' : '')}>
        <div className="wrap navin">
          <Logo light />
          <nav className={'navlinks' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
            {links.map(([l, h]) => <a key={l} href={h}>{l}</a>)}
            <a className="btn gold sm" href="#visit">Plan a visit</a>
          </nav>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i></i><i></i><i></i></button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <video className="herobg" src="/church/hero.mp4" poster="/church/hero.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" onError={(e) => { e.currentTarget.style.display = 'none'; }}></video>
          <div className="hshade" aria-hidden="true"></div>
          <div className="rays" aria-hidden="true"></div>
          <div className="wrap heroin">
            <div className="herotext">
              <span className="eyebrow gold">Welcome to {CHURCH.name} &middot; Port Harcourt</span>
              <h1>A place to belong.<br /><em>A people to love.</em></h1>
              <p>Come as you are. Meet Jesus, find a family and discover the purpose God has for your life.</p>
              <div className="cta">
                <a className="btn gold" href="#visit">Plan a visit</a>
                <a className="btn ghost" href="#sermons"><Ico n="play" size={16} /> Watch a sermon</a>
              </div>
            </div>
            <div className="nextcard">
              <span className="eyebrow gold">Next celebration service</span>
              <h3>Sunday, 10:30 AM</h3>
              <Countdown />
              <a className="btn gold full" href="#sermons"><Ico n="play" size={16} /> Watch live and replays</a>
              <p className="small"><Ico n="pin" size={15} /> {CHURCH.address}</p>
            </div>
          </div>
        </section>

        <section className="strip">
          <div className="wrap stripin">
            <div><b>2</b><span>Sunday services</span></div>
            <div><b>6</b><span>Ministries to join</span></div>
            <div><b>Live</b><span>Stream every Sunday</span></div>
            <div><b>Open</b><span>To everyone, always</span></div>
          </div>
        </section>

        <section className="sec cream" id="about">
          <div className="wrap aboutGrid">
            <Reveal>
              <div className="pastor">
                <div className="avatar" aria-hidden="true">DE</div>
                <h3>Pastor Daniel Eze</h3>
                <p>Senior Pastor</p>
              </div>
            </Reveal>
            <Reveal>
              <SectionHead eyebrow="Our story" title="Built on Christ, open to everyone" />
              <p className="lead">We are a growing church family in Port Harcourt. We believe the Bible is God&rsquo;s Word, that Jesus is Lord and that every person matters to God.</p>
              <ul className="beliefs">
                <li><Ico n="check" size={18} /> We worship with passion and honesty</li>
                <li><Ico n="check" size={18} /> We teach the Bible clearly, verse by verse</li>
                <li><Ico n="check" size={18} /> We pray for one another and serve our city</li>
              </ul>
            </Reveal>
          </div>
        </section>

        <Visit />
        <Sermons />
        <Events />

        <section className="sec cream" id="ministries">
          <div className="wrap">
            <SectionHead eyebrow="Ministries" title="Find your place to serve and grow" text="There is a group for every age and season of life." />
            <div className="mgrid">
              {MINISTRIES.map((m) => (
                <article className="mcard" key={m.name}>
                  <span className="mico"><Ico n={m.icon} size={26} /></span>
                  <h3>{m.name}</h3>
                  <p>{m.text}</p>
                  <small><Ico n="clock" size={14} /> {m.when}</small>
                  <a href={wa('Hello, I would like to join the ' + m.name + ' ministry.')} target="_blank" rel="noreferrer">Join this group &rarr;</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Give />
        <Prayer />

        <section className="sec cream" id="contact">
          <div className="wrap narrow center">
            <SectionHead eyebrow="Contact" title="We would love to hear from you" text="Questions about the church, a visit or a ministry? Send us a message." />
            <div className="cta c">
              <a className="btn navybtn" href={wa('Hello, I have a question about ' + CHURCH.name + '.')} target="_blank" rel="noreferrer"><Ico n="phone" size={18} /> Chat with us on WhatsApp</a>
            </div>
            <p className="addr2"><Ico n="pin" size={16} /> {CHURCH.address}, Rivers State</p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap footin">
          <div>
            <Logo light />
            <p>A place to belong. A people to love.</p>
          </div>
          <div>
            <h4>Services</h4>
            {SERVICES.map((s) => <p key={s.name + s.day}>{s.day}, {s.time}</p>)}
          </div>
          <div>
            <h4>Visit us</h4>
            <p>{CHURCH.address}</p>
            <p>{CHURCH.city}</p>
          </div>
        </div>
        <div className="wrap fcopy">
          <span>&copy; 2026 {CHURCH.name}</span>
          <span>Demo website by CodeByEmmanuel &middot; not a real church</span>
        </div>
      </footer>
    </>
  );
}