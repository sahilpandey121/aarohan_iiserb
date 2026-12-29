import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MapPin, Plus, X, CalendarDays, Instagram, Bookmark } from 'lucide-react';
import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import { instagram, programme } from '../programme';

function EventDialog({event, close, saved, toggle}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return <dialog ref={ref} aria-labelledby="event-name" onCancel={close}
    onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <article>
      <div className={'art ' + event.art} />
      <button className="dismiss" aria-label="Close details" onClick={close}><X /></button>
      <div className="details">
        <span className="kicker">{event.category}</span>
        <h3 id="event-name">{event.name}</h3>
        <p>{event.description}</p>
        {event.date && <p><CalendarDays size={17} /> {event.date} (tentative)</p>}
        {event.venue && <p><MapPin size={17} /> {event.venue}</p>}
        <div className="detail-actions">
          <button className="pill" aria-pressed={saved} onClick={toggle}>
            <Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/>{saved ? 'Saved' : 'Save event'}
          </button>
          <a className="inline-link" href={instagram} target="_blank" rel="noreferrer">Festival updates <ArrowUpRight size={17}/></a>
        </div>
      </div>
    </article>
  </dialog>;
}

function Events() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = useState(() => {
    try {
      const names = JSON.parse(localStorage.getItem('aarohan:saved'));
      return Array.isArray(names) ? names : [];
    } catch { return []; }
  });
  function toggle() {
    const name = selected.name;
    const next = saved.includes(name) ? saved.filter(item => item !== name) : [...saved, name];
    setSaved(next);
    try { localStorage.setItem('aarohan:saved', JSON.stringify(next)); }
    catch { /* Keep the selection available for this visit. */ }
  }
  const favourites = programme.filter(event => saved.includes(event.name));
  const filters = ['All', 'Cultural', 'Technical', 'Workshop', 'Saved'];
  const visible = filter === 'Saved' ? favourites : programme.filter(event => filter === 'All' || filter === event.category);
  const schedule = visible.filter(event => event.date);
  return <section className="content" id="events">
    <p className="kicker">Programme preview</p>
    <h2>Explore Events</h2>
    <div className="filters" role="group" aria-label="Filter events">
      {filters.map(type => <button key={type} aria-pressed={filter === type} onClick={() => setFilter(type)}>
        {type === 'Saved' ? <><Bookmark size={14}/> Saved ({favourites.length})</> : type === 'Workshop' ? 'Workshops' : type}
      </button>)}
    </div>
    <div className="posters">
      {visible.filter(event => !event.date).map(event =>
        <button className="poster" key={event.name} onClick={() => setSelected(event)} aria-haspopup="dialog">
          <span className={'art ' + event.art} />
          {saved.includes(event.name) && <span className="saved-mark" aria-label="Saved"><Bookmark size={18} fill="currentColor"/></span>}
          <span className="caption"><small>{event.category}</small>{event.name}</span>
          <ArrowUpRight size={24} />
        </button>
      )}
    </div>
    {schedule.length > 0 && <div className="schedule">
      <h3>Schedule preview</h3>
      <p>These days and venues are tentative. Check <a href={instagram} target="_blank" rel="noreferrer">@aarohan.iiserb</a> for the final programme.</p>
      {schedule.map(event => <button key={event.name} onClick={() => setSelected(event)} aria-haspopup="dialog">
        <span>{event.date}</span><strong>{event.name} {saved.includes(event.name) && <Bookmark size={14} fill="currentColor"/>}</strong>
        <span><MapPin size={15}/>{event.venue}</span><ArrowUpRight size={18}/>
      </button>)}
    </div>}
    {!visible.length && <p>Open an event and choose “Save event” to find it here on this device.</p>}
    {selected && <EventDialog event={selected} saved={saved.includes(selected.name)} toggle={toggle} close={() => setSelected(null)} />}
  </section>;
}

const questions = [
  ['Where is Aarohan held?', <>At IISER Bhopal, Bhopal Bypass Road, Bhauri, Madhya Pradesh 462066. <a href="https://www.google.com/maps/search/?api=1&query=IISER+Bhopal+Bhauri" target="_blank" rel="noreferrer">Get directions ↗</a></>],
  ['Where can I find dates and artist announcements?', <>Follow <a href={instagram} target="_blank" rel="noreferrer">@aarohan.iiserb</a> for confirmed dates, artist reveals and programme updates.</>],
  ['Can I save events for later?', 'Open any event and choose “Save event”. Your shortlist stays in the Saved filter on this browser.'],
  ['Where can I find photos from previous editions?', <>Visit the <a href="#gallery">festival gallery</a> for the 2025 aftermovie, concert photos and full archive.</>],
  ['Who handles sponsorships and merchandise?', <>For sponsorships or merchandise, <a href="#contact">call or email the organising team</a>.</>],
];

export default function Home() {
  return <>
    <Hero />
    <section id="about" className="content about">
      <div className="history">
        <div className="history-photo">
          <img src={import.meta.env.BASE_URL + 'gallery/dj-live.jpg'} loading="lazy" alt="DJ performing under blue stage lights at Aarohan"/>
        </div>
        <div>
          <p className="kicker">Our story</p>
          <h2>About Aarohan</h2>
          <p>Aarohan brings together two IISER Bhopal traditions, Enthuzia and Armageddon. At the institute’s annual student festival, a morning of clay and rangoli can lead to an afternoon of robotics and a night of live music.</p>
          <p>Students run the show, from building the robots and designing the costumes to playing the last set of the night.</p>
          <div className="legacy"><span><strong>15+</strong> years of history</span><span><strong>50+</strong> festival events</span></div>
          <a className="inline-link" href={instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Festival updates <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
    <Events />
    <Gallery />
    <section className="content faq" id="faqs">
      <p className="kicker">Plan your visit</p>
      <h2>FAQs</h2>
      {questions.map(([q,a]) => <details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}
    </section>
  </>;
}
