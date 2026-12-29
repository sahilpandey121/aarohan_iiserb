import React from 'react';
import { ArrowUp, Instagram, Phone, Mail } from 'lucide-react';
import { Brand } from './Navbar';
import { Link } from 'react-router-dom';
import { instagram } from '../programme';

const team = [
  { name: 'Kushal Varshney', role: 'Convener', office: 'Acting President', phone: '6398618110', email: 'kushalv24@iiserb.ac.in' },
  { name: 'Om Sahu', role: 'Convener', office: 'RC Secretary', phone: '6263360336', email: 'omsahu24@iiserb.ac.in' },
  { name: 'Tannishtha Bhattacharya', role: 'Co-Convener', office: 'Female, SSR', phone: '9088058000', email: 'tannishtha24@iiserb.ac.in' },
];

export default function Footer() {
  return <>
    <section className="content contact" id="contact">
      <p className="kicker">Organising team · 2026–27</p>
      <h2>Get in touch</h2>
      <div className="organisers">
        {team.map(({ name, role, office, phone, email }) =>
          <article key={email}>
            <h3>{name}</h3>
            <p>{role} · {office}</p>
            <a href={'tel:+91' + phone}><Phone size={16}/>+91 {phone.slice(0,5)} {phone.slice(5)}</a>
            <a href={'mailto:' + email}><Mail size={16}/>{email}</a>
          </article>
        )}
      </div>
    </section>
    <footer>
      <Brand />
      <span>© {new Date().getFullYear()} Aarohan · IISER Bhopal</span>
      <a href={instagram} target="_blank" rel="noreferrer"><Instagram size={17}/> @aarohan.iiserb</a>
      <Link aria-label="Back to home" to="/#home">Back to top <ArrowUp size={17}/></Link>
    </footer>
  </>;
}
