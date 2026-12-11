import type { ReactNode } from 'react';

export function SectionHeading({ id, chapter, label, children }: { id: string; chapter: string; label: string; children: ReactNode }) {
  return <div className="section-heading"><div className="chapter"><span>CH. {chapter}</span><i />{label}</div>
    <h2 id={id}>{children}</h2></div>;
}
