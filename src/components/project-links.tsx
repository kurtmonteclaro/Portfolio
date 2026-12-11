import { ArrowUpRight, GitBranch } from 'lucide-react';
import type { Project } from '@/data/portfolio';

export function ProjectLinks({ project }: { project: Project }) {
  return <div className="project-links"><a href={project.github}><GitBranch size={15} />GitHub repository</a>
    {project.demo && <a href={project.demo}>Live demo <ArrowUpRight size={15} /></a>}
  </div>;
}
