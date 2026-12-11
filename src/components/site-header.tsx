'use client';

import { BookOpen, Menu, X, Clock3 } from 'lucide-react';
import { motion, useScroll } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '@/data/portfolio';
import { SectionLink } from './section-link';
import { ThemeToggle } from './notebook-settings';

const manila = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: false,
});

function Clock() {
  const [time, setTime] = useState('––:––');
  useEffect(() => {
    const update = () => setTime(manila.format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="clock"><Clock3 size={13} />{time} PHT</span>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'));
    let frame = 0;
    function update() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bottom = Math.ceil(window.scrollY + innerHeight) >= document.documentElement.scrollHeight;
        const section = bottom ? sections.at(-1) : sections.findLast(s => s.getBoundingClientRect().top <= 145);
        setActive(section?.id ?? 'home');
      });
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <header className="site-header" onKeyDown={e => {
    if (e.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <motion.div className="progress-line" style={{ scaleX: scrollYProgress }} />
    <div className="header-inner">
      <SectionLink className="brand" href="#home" onNavigate={() => setOpen(false)}>
        <span className="brand-mark"><BookOpen size={20} strokeWidth={1.7} /></span>Kurt’s Notebook<span className="brand-period">.</span>
      </SectionLink>
      <nav id="navigation" className="site-nav" data-open={open} aria-label="Main navigation">
        {navigation.map(({ id, label }) => <SectionLink key={id} href={`#${id}`}
          aria-current={active === id ? 'location' : undefined} onNavigate={() => setOpen(false)}>{label}</SectionLink>)}
      </nav>
      <div className="header-tools"><Clock /><ThemeToggle />
        <button className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </div>
  </header>;
}
