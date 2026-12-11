'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { portfolio } from '@/data/portfolio';

export function CopyEmail() {
  const [message, setMessage] = useState('');
  return <div className="copy-email"><button aria-label="Copy email address" onClick={async () => {
    try { await navigator.clipboard.writeText(portfolio.email); setMessage('Email address copied'); }
    catch { setMessage('Select the address above to copy it.'); }
  }}>{message === 'Email address copied' ? <Check size={16} /> : <Copy size={16} />}</button>
    <span role="status">{message}</span></div>;
}

export function PaperInteractions() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const supported = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let magnet: HTMLElement | null = null;
    const reset = () => {
      if (cursor.current) cursor.current.style.opacity = '0';
      magnet?.style.removeProperty('translate');
      magnet = null;
    };
    const move = (e: PointerEvent) => {
      if (!supported.matches || e.pointerType !== 'mouse') { reset(); return; }
      const el = e.target instanceof Element ? e.target : null;
      const next = el?.closest<HTMLElement>('.magnetic') ?? null;
      if (next !== magnet) reset();
      magnet = next;
      if (next) {
        const box = next.getBoundingClientRect();
        next.style.translate = `${(e.clientX - box.left - box.width / 2) * .055}px ${(e.clientY - box.top - box.height / 2) * .09}px`;
      }
      if (cursor.current) {
        cursor.current.style.opacity = el?.closest('.portrait-scene') ? '0.65' : '0';
        cursor.current.style.transform = `translate(${e.clientX - 14}px,${e.clientY - 14}px)`;
      }
    };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', reset);
    supported.addEventListener('change', reset);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('page-in-view'); observer.unobserve(entry.target);
      }
    }, { threshold: .08 });
    document.querySelectorAll('.section-heading, .education-entry').forEach(el => observer.observe(el));
    return () => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', reset);
      supported.removeEventListener('change', reset); observer.disconnect(); reset();
    };
  }, []);
  return <div ref={cursor} className="pencil-cursor" aria-hidden="true" />;
}
