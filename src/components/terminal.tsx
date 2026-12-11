'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { CornerDownLeft, TerminalSquare } from 'lucide-react';
import { portfolio, projects } from '@/data/portfolio';
import { toolbox } from '@/data/toolbox';

type Output = { command: string; message: string; link?: { href: string; label: string; download?: string } };
const commands = ['help', 'about', 'projects', 'gister', 'creditor', 'probetect', 'stack', 'contact', 'resume', 'clear', 'theme'];

export function Terminal() {
  const { resolvedTheme, setTheme } = useTheme();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<Output[]>([]);
  const history = useRef<string[]>([]);
  const position = useRef(0);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);

  function run(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    setInput('');
    history.current = [...history.current.slice(-49), command];
    position.current = history.current.length;
    if (command === 'clear') { setLines([]); return; }
    const project = projects.find(p => p.id === command);
    let message: string;
    let link: Output['link'];
    if (project) {
      message = [project.name + ' · ' + project.title, project.description, project.development, project.planned].filter(Boolean).join('\n');
      link = { href: project.demo ?? project.github, label: project.demo ? 'Open live site' : 'View repository' };
    } else {
      switch (command) {
        case 'help': message = commands.join('  ·  '); break;
        case 'about': message = portfolio.name + ' — ' + portfolio.introduction; break;
        case 'projects': message = projects.map((p, i) => '00' + (i + 1) + '  ' + p.name + ' — ' + p.title).join('\n') + '\nType a project name to read its notes.'; break;
        case 'stack': message = toolbox.map(g => g.category + ' — ' + g.tools.map(t => t.name).join(', ')).join('\n'); break;
        case 'contact': message = 'Open to IT internships and OJT in ' + portfolio.location + '.'; link = { href: 'mailto:' + portfolio.email, label: portfolio.email }; break;
        case 'resume': message = 'Kurt David M. Monteclaro · PDF résumé'; link = { href: portfolio.resume.href, label: 'Download résumé', download: portfolio.resume.filename }; break;
        case 'theme': {
          const next = resolvedTheme === 'dark' ? 'light' : 'dark';
          setTheme(next); message = next === 'dark' ? 'Midnight notebook opened.' : 'Back to the daylight pages.'; break;
        }
        case 'meow': message = '/ᐠ｡ꞈ｡ᐟ\\  Coding buddy found. Today’s review: needs more naps.'; break;
        default: message = 'Unknown command. Type help to see the command list.';
      }
    }
    setLines(previous => [...previous.slice(-39), { command, message, link }]);
  }

  return <div className="terminal" id="terminal" tabIndex={-1} aria-label="Interactive mini terminal">
    <div className="terminal-bar"><span aria-hidden="true">● ● ●</span><span>kurt@notebook ~</span><TerminalSquare size={14} /></div>
    <div className="terminal-content">
      <p>Type <button className="terminal-help" onClick={() => run('help')}>help</button> to explore my notebook.</p>
      <div className="terminal-log" role="log" aria-label="Command output" aria-live="polite" ref={log}>
        {lines.map((line, i) => <div key={i}><b>$ {line.command}</b><p>{line.message}</p>
          {line.link && <a href={line.link.href} download={line.link.download}>{line.link.label} ↗</a>}</div>)}
      </div>
      <form onSubmit={e => { e.preventDefault(); run(input); }}>
        <label htmlFor="command"><span aria-hidden="true">❯</span><span className="sr-only">Terminal command</span></label>
        <input id="command" autoCapitalize="off" autoComplete="off" spellCheck={false}
          placeholder="enter command…" value={input} maxLength={100} onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
            e.preventDefault();
            position.current = Math.max(0, Math.min(history.current.length, position.current + (e.key === 'ArrowUp' ? -1 : 1)));
            setInput(history.current[position.current] ?? '');
          }} />
        <button aria-label="Run command"><CornerDownLeft size={16} /></button>
      </form>
    </div>
  </div>;
}
