import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, BookMarked, BriefcaseBusiness, FolderOpen, GitBranch, Mail, MapPin, Paperclip } from 'lucide-react';
import { Hero } from '@/components/hero';
import { ProjectCard } from '@/components/project-card';
import { SectionHeading } from '@/components/section-heading';
import { TagList } from '@/components/tag-list';
import { Toolbox } from '@/components/toolbox';
import { Terminal } from '@/components/terminal';
import { CopyEmail, PaperInteractions } from '@/components/paper-interactions';
import { portfolio, projects } from '@/data/portfolio';

export default function HomePage() {
  return <main id="main-content" tabIndex={-1}>
    <Hero />
    <section id="projects" className="section archive-section" tabIndex={-1} aria-labelledby="projects-title"><div className="page-container">
      <div className="section-top"><SectionHeading id="projects-title" chapter="02" label="Selected work">Project archive<span>.</span></SectionHeading>
        <div className="archive-annotation hand">Open an entry <ArrowDownRight size={25} /></div></div>
      <div className="archive-index"><span><FolderOpen size={14} /> projects / index</span><span>{String(projects.length).padStart(2, '0')} ENTRIES</span></div>
      {projects.map((project, i) => <ProjectCard key={project.id} project={project} number={String(i + 1).padStart(3, '0')} />)}
      <a className="text-link archive-link" href={portfolio.github}>More on GitHub <ArrowUpRight size={15} /></a>
    </div></section>

    <section id="about" className="section about-section ruled-paper" tabIndex={-1} aria-labelledby="about-title"><div className="page-container about-layout">
      <div><SectionHeading id="about-title" chapter="03" label="About">Behind the notebook<span>.</span></SectionHeading>
        <div className="about-copy">{portfolio.about.map(p => <p key={p}>{p}</p>)}</div>
        <div className="hand signature">Kurt Monteclaro</div></div>
      <aside className="sticky-note"><Paperclip className="paperclip" size={32} aria-hidden="true" />
        <h3 className="hand">A few field notes</h3>
        <p><MapPin size={18} />{portfolio.location}</p><p><BookMarked size={18} />BS Information Technology</p>
        <p><BriefcaseBusiness size={18} />Seeking an internship or OJT</p></aside>
    </div></section>

    <section id="skills" className="section" tabIndex={-1} aria-labelledby="skills-title"><div className="page-container">
      <SectionHeading id="skills-title" chapter="04" label="Tech stack">The developer’s toolbox<span>.</span></SectionHeading><Toolbox />
    </div></section>

    <section id="education" className="section experience-section" tabIndex={-1} aria-labelledby="education-title"><div className="page-container">
      <SectionHeading id="education-title" chapter="05" label="Experience">Education &amp; experience<span>.</span></SectionHeading>
      {portfolio.education.map((e, i) => <article key={e.institution} className="education-entry">
        <time dateTime={e.graduation.dateTime}>{e.graduation.dateTime.slice(0, 4)}<small>{e.graduation.label}</small></time>
        <Image src={i === 0 ? '/images/education/cit-u-seal.png' : '/images/education/uc-logo.png'} alt="" width={48} height={48} />
        <div><h3>{e.program}</h3><strong>{e.institution}</strong><p>{e.details}</p><TagList items={e.highlights} /></div>
      </article>)}
    </div></section>

    <section id="contact" className="section contact-section ruled-paper" tabIndex={-1} aria-labelledby="contact-title"><div className="page-container contact-layout">
      <div><SectionHeading id="contact-title" chapter="06" label="Contact">Let’s connect<span>.</span></SectionHeading>
        <p className="contact-copy">I’m looking for an IT internship or OJT. If there’s a place for me on your team, I’d love to hear from you.</p>
        <div className="email-row"><a className="text-link" href={`mailto:${portfolio.email}`}><Mail size={17} />{portfolio.email}</a><CopyEmail /></div>
        <div className="socials"><a href={portfolio.github}><GitBranch size={15} />GitHub</a><i /><a href={portfolio.linkedin}>LinkedIn <ArrowUpRight size={14} /></a></div>
      </div><Terminal />
    </div></section><PaperInteractions />
  </main>;
}
