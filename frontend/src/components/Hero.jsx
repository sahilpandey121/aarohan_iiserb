import Wordmark from './Wordmark';
import React, { useState, useEffect } from 'react';
import { ArrowDownRight, Instagram, Maximize, Minimize } from 'lucide-react';
import { instagram } from '../programme';

function Fullscreen() {
  const [full, setFull] = useState(false);
  const [hint, setHint] = useState(false);
  useEffect(() => {
    const update = () => setFull(Boolean(document.fullscreenElement || document.webkitFullscreenElement));
    document.addEventListener('fullscreenchange', update);
    document.addEventListener('webkitfullscreenchange', update);
    update();
    return () => {
      document.removeEventListener('fullscreenchange', update);
      document.removeEventListener('webkitfullscreenchange', update);
    };
  }, []);
  async function change() {
    setHint(false);
    try {
      const root = document.documentElement;
      if (full) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    } catch {
      setHint(true);
    }
  }
  const label = full ? 'Exit fullscreen' : 'Fullscreen';
  return <button className="fullscreen" onClick={change} aria-label={label} title={label}>
    {full ? <Minimize size={19} /> : <Maximize size={19} />}<span>{label}</span>
    {hint && <small role="status">Use your browser’s fullscreen option on this device.</small>}
  </button>;
}

export default function Hero() {
  return <section id="home" className="hero" aria-label="IISER Bhopal annual student festival">
    <div className="hero-copy">
      <p className="eyebrow">IISER Bhopal presents</p>
      <h1><span className="sr-only">Aarohan</span><Wordmark /></h1>
      <a href="#events" className="pill">Explore Events <ArrowDownRight size={19} /></a>
    </div>
    <div className="hero-base">
      <a href={instagram} target="_blank" rel="noreferrer" aria-label="Aarohan on Instagram"><Instagram size={19}/><span>@aarohan.iiserb</span></a>
      <Fullscreen />
    </div>
  </section>;
}
