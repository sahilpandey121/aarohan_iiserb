import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CirclePlay, Expand, X } from 'lucide-react';
import { aftermovie, archive, performers } from '../programme';

const images = [
  ['lights', 'A view from the stage on the first night'],
  ['vibhor', 'Vibhor Live under the spotlights'],
  ['kabir', 'Kabir Cafe in amber light'],
  ['drums', 'Behind the drum kit'],
  ['dj', 'A DJ set on the second night'],
  ['crowd', 'The front row at Aarohan'],
];
const photo = name => import.meta.env.BASE_URL + 'gallery/' + name + '.webp';

export default function Gallery() {
  const modal = useRef(null);
  const [current, setCurrent] = useState(0);
  const step = offset => setCurrent(i => (i + offset + images.length) % images.length);
  return <section id="gallery" className="content gallery">
    <p className="kicker">Aarohan ’25</p>
    <h2>Festival gallery</h2>
    <div className="album">
      {images.map(([name, caption], i) =>
        <button key={name} aria-label={caption} aria-haspopup="dialog"
          onClick={() => { setCurrent(i); modal.current.showModal(); }}>
          <img src={photo(name)} alt="" loading="lazy" />
          <Expand size={18}/>
        </button>)}
    </div>
    <div className="gallery-links">
      <a href={aftermovie} target="_blank" rel="noreferrer" className="pill"><CirclePlay size={19}/> Watch Aftermovie</a>
      <a href={archive} target="_blank" rel="noreferrer" className="inline-link">Full photo archive <ArrowUpRight size={18}/></a>
    </div>
    <dialog className="lightbox" aria-label="Aarohan 2025 photos" ref={modal}
      onClick={e => { if (e.target === e.currentTarget) modal.current.close(); }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}>
      <button className="dismiss" onClick={() => modal.current.close()} aria-label="Close photo"><X/></button>
      <img src={photo(images[current][0])} alt={images[current][1]} loading="lazy"/>
      <div>
        <button aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft/></button>
        <span aria-live="polite">{current + 1} / {images.length} · {images[current][1]}</span>
        <button aria-label="Next photo" onClick={() => step(1)}><ArrowRight/></button>
      </div>
    </dialog>
    <div className="performers">
      <h3>Past performers</h3>
      <ul>{performers.map(([name, id]) => <li key={name}>{id ?
        <a href={'https://www.instagram.com/aarohan.iiserb/p/' + id + '/'} target="_blank" rel="noreferrer">{name} <ArrowUpRight size={15}/></a>
        : name}</li>)}</ul>
    </div>
  </section>;
}
