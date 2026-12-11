'use client';

import { useState } from 'react';
import { ArrowUpRight, Cable } from 'lucide-react';
import { toolbox } from '@/data/toolbox';

export function Toolbox() {
  const [category, setCategory] = useState(toolbox[0].category);
  const [selected, setSelected] = useState(toolbox[0].tools[0]);
  const group = toolbox.find(g => g.category === category)!;
  function choose(name: string) {
    const next = toolbox.find(g => g.tools.some(t => t.name === name));
    if (next) { setCategory(next.category); setSelected(next.tools.find(t => t.name === name)!); }
  }
  return <div className="toolbox"><div className="filters" aria-label="Filter technologies" role="group">
    {toolbox.map(g => <button key={g.category} aria-pressed={category === g.category}
      onClick={() => { setCategory(g.category); setSelected(g.tools[0]); }}>{g.category}</button>)}
    </div><div className="toolbox-body"><div className="tool-grid">
      {group.tools.map(t => <button key={t.name} aria-pressed={selected.name === t.name}
        onMouseEnter={() => setSelected(t)} onFocus={() => setSelected(t)} onClick={() => setSelected(t)}>
        <b aria-hidden="true">{t.mark}</b>{t.name}</button>)}
    </div><div className="tool-note"><span className="hand">From my toolbox</span><h3>{selected.name}</h3>
      <p>{selected.description}</p><div className="related"><Cable size={17} /><span>Works with</span>
        {selected.related.map(name => <button key={name} onClick={() => choose(name)}>{name}<ArrowUpRight size={12} /></button>)}
      </div></div></div></div>;
}
