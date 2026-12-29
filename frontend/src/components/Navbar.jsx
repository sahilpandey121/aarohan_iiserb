import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const sections = ['Home', 'About', 'Events', 'Gallery', 'FAQs'];

export function Brand() {
  return <Link className="brand" to="/#home" aria-label="Aarohan home">
    <img src={import.meta.env.BASE_URL + 'flame.svg'} alt="" />Aarohan
  </Link>;
}

export default function Navbar() {
  const { pathname, hash, key } = useLocation();

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);


  useEffect(() => {
    setOpen(false);
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key, hash]);

  useEffect(() => {
    function update() {
      setScrolled(scrollY > 30);
      const current = [...sections, 'Contact'].map(label => document.getElementById(label.toLowerCase()))
        .filter(el => el && el.getBoundingClientRect().top < innerHeight * 0.35).pop();
      setActive(window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2 ? 'contact' : current?.id);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  return <header className={'masthead ' + (scrolled || open || pathname !== '/' ? 'solid' : '')}
    onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); toggle.current.focus(); } }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <Brand />
    <nav aria-label="Main" id="navigation" className={open ? 'expanded' : ''}>
      {sections.map(label => {
        const id = label.toLowerCase();
        return <Link key={id} to={'/#' + id} aria-current={active === id ? 'location' : undefined}>{label}</Link>;
      })}
    </nav>
    <div className="nav-actions">
      <Link className="pill" to="/#contact">Contact <ArrowUpRight size={17}/></Link>
      <button ref={toggle} aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'}
        className="mobile-only" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>;
}
