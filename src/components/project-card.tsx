'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Plus, Minus, GitBranch, Check, Paperclip } from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { ProjectLinks } from './project-links';
import { TagList } from './tag-list';

export function ProjectCard({ project, number }: { project: Project; number: string }) {
  const [open, setOpen] = useState(false);
  return <article className={`project-entry entry-${project.id}`} data-expanded={open}>
    <h3><button className="entry-summary" onClick={() => setOpen(!open)}
      aria-expanded={open} aria-controls={`entry-${project.id}`}>
      <span className="entry-thumbnail" aria-hidden="true">
        <Image src={project.screenshot.src} width={256} height={154} alt="" sizes="125px" />
        <span className="thumb-tape" />
      </span>
      <span className="entry-copy"><span className="entry-index"><GitBranch size={12} /> NO. {number}
        {project.note && <span className="entry-note">{project.note}</span>}</span>
        <strong>{project.name}</strong>
        <span className="entry-title">{project.title}</span>
        <span className="entry-stack">{project.technologies.slice(0, 3).join('  /  ')}</span>
      </span>
      <span className="entry-status"><i />{project.status}</span>
      <span className="expand-icon">{open ? <Minus size={19} /> : <Plus size={19} />}</span>
    </button></h3>
    <div className="entry-reveal" id={`entry-${project.id}`} inert={!open}>
      <div className="reveal-clip"><div className="entry-detail">
        <div><div className="evidence-photo">
          {project.id === 'gister' && <div className="repo-title"><GitBranch size={13} />kurtmonteclaro / Gister</div>}
          <Image src={project.screenshot.src} alt={project.screenshot.alt} width={960} height={540} /></div>
          <p className="evidence-caption"><Paperclip size={13} />{project.name} · Project screenshot</p>
          <ProjectLinks project={project} />
        </div>
        <div><p>{project.description}</p><ul className="features">{project.features.map(feature =>
          <li key={feature}><Check size={14} />{feature}</li>)}</ul>
          <TagList items={project.technologies} /><h4>Development notes</h4><p className="development">{project.development}</p>
          {project.planned && <p className="roadmap"><strong>Planned</strong> · {project.planned}</p>}
          {project.id === 'gister' && <a className="verification-link" href={project.github + '/blob/main/docs/PROGRESS.md'}>Read the verification record ↗</a>}
        </div>
      </div></div>
    </div>
  </article>;
}
