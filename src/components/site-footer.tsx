import { ArrowUp, BookOpen } from 'lucide-react';
import { SectionLink } from './section-link';

export function SiteFooter() {
  return <footer className="site-footer"><div className="page-container footer-inner">
    <span><BookOpen size={17} />End of notebook</span><span className="hand">Built by Kurt</span>
    <SectionLink href="#home">Back to top <ArrowUp size={14} /></SectionLink>
  </div></footer>;
}
