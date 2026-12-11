'use client';

import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Download, GitBranch, Mail, MapPin, RotateCcw } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { portfolio } from '@/data/portfolio';
import { SectionLink } from './section-link';

const roles = ['Software Developer', 'Web Developer', 'IT Student', 'Problem Solver'];

function TypedRole() {
  const reduced = useReducedMotion();
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (reduced) return;
    let index = 0;
    let length = roles[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      length += deleting ? -1 : 1;
      setText(roles[index].slice(0, length));
      let delay = deleting ? 48 : 82;
      if (length === 0) { index = (index + 1) % roles.length; deleting = false; delay = 260; }
      if (length === roles[index].length) { deleting = true; delay = 2400; }
      timer = setTimeout(tick, delay);
    }
    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, [reduced]);
  return <p className="role-line"><span aria-hidden="true" className="prompt-symbol">&gt;_</span>
    <span className="sr-only">{portfolio.headline}</span><span aria-hidden="true">{reduced ? roles[0] : text}<i /></span>
  </p>;
}

function PortraitScene() {
  const [flipped, setFlipped] = useState(false);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scene = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, -18]);
  return <div ref={scene} className="portrait-scene" onPointerMove={e => {
    if (e.pointerType !== 'mouse' || reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 13);
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 13);
  }} onPointerLeave={() => { x.set(0); y.set(0); }}>
    <motion.div className="scene-inner" style={{ y: reduced ? 0 : drift }}>
      <div className="graph-sheet" aria-hidden="true" />
      <motion.div className="portrait-doodles" aria-hidden="true" style={{ x, y }}>
        <svg className="spark-doodle" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M29 9q2 21 14 25-14 1-19 18 0-15-15-19 14-5 20-24ZM57 5q1 9 9 13-9 1-12 11-1-10-10-13 9-3 13-11Z" />
        </svg>
      </motion.div>
      <button className="polaroid" onClick={() => setFlipped(!flipped)} aria-pressed={flipped}
        aria-label={flipped ? 'Show portrait' : 'Turn over portrait to read Kurt’s note'}>
        <span className="masking-tape" aria-hidden="true" />
        <span className="photo-window">
          <Image src={portfolio.aboutPortrait.src} alt={portfolio.aboutPortrait.alt} width={420} height={525} loading="eager" fetchPriority="high" />
          {flipped && <span className="photo-note">A note to myself<br /><b>Stay curious.<br />Keep building.</b><em>— Kurt</em></span>}
        </span>
        <span className="photo-caption">Kurt, in Cebu <RotateCcw size={14} /></span>
      </button>
      <motion.div drag={!reduced} dragConstraints={{ left: -26, right: 24, top: -22, bottom: 28 }} dragElastic={0.13}
        dragMomentum={false} className="code-sticker" aria-hidden="true">
        <svg viewBox="0 0 106 106"><path d="m53 5 10 11 15-6 3 16 16 2-5 16 11 10-13 10 3 16-17 1-6 15-14-8-12 11-8-15-16 1 1-17-14-7 9-14-8-13 16-6 2-16 16 4z" fill="currentColor" stroke="#302c24" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="m38 43-13 9 13 9m28-19 13 9-13 10m-8-28-11 37" fill="none" stroke="#302c24" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </motion.div>
      <SectionLink href="#terminal" className="cat-window" aria-label="Open Kurt’s mini terminal">
        <span className="cat-bar"><span>● ● ●</span><span>cat.exe</span></span>
        <picture><source media="(prefers-reduced-motion: reduce)" srcSet="/images/coding-cat-still.webp" />
          <Image alt="Pixel-art cat coding at a computer" width={185} height={100} src="/images/coding-cat.gif" unoptimized /></picture>
      </SectionLink>
      <div className="cat-caption" aria-hidden="true"><svg viewBox="0 0 63 30"><path d="M59 23C37 29 14 23 6 6m0 0 1 11M6 6l11 4" /></svg>my coding buddy</div>
    </motion.div>
  </div>;
}

export function Hero() {
  return <section className="hero ruled-paper" id="home" tabIndex={-1} aria-labelledby="hero-name">
    <div className="page-container hero-inner">
      <div className="hero-copy">
        <div className="chapter"><span>CH. 01</span><i />INTRODUCTION</div>
        <p className="hand hello">Hey there, I’m <svg viewBox="0 0 49 28" aria-hidden="true"><path d="M2 4q25-4 39 15m-12-3 13 6 1-13" /></svg></p>
        <h1 id="hero-name">{portfolio.nameLines[0]}<br /><span>{portfolio.nameLines[1]}<svg viewBox="0 0 510 24" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M5 15Q175 -1 498 11M26 20Q263 5 468 16" /></svg></span><b>.</b></h1>
        <TypedRole />
        <p className="hero-intro">An IT student in Cebu building useful web applications and exploring how things work, one project at a time.</p>
        <div className="hero-actions">
          <SectionLink className="button primary magnetic" href="#projects">Explore Projects <ArrowDownRight size={17} /></SectionLink>
          <a className="button secondary magnetic" href={portfolio.resume.href} download={portfolio.resume.filename}><Download size={16} /> Download Resume</a>
        </div>
        <div className="socials"><a href={portfolio.github}><GitBranch size={15} />GitHub</a><i />
          <a href={portfolio.linkedin}><span className="linkedin-icon">in</span>LinkedIn</a><i />
          <a href={`mailto:${portfolio.email}`}><Mail size={15} />Email <ArrowUpRight size={11} /></a>
        </div>
      </div>
      <PortraitScene />
    </div>
    <div className="page-container hero-foot"><span><i className="status-dot" /> Open to internships &amp; OJT</span>
      <span><MapPin size={13} />{portfolio.location}</span><span className="branch"><GitBranch size={13} />main</span>
    </div>
  </section>;
}
