import Link from 'next/link';
import { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
  /** Span both columns without the featured layout (odd last card) */
  wide?: boolean;
}

export default function ProjectCard({ project, index, featured = false, wide = false }: ProjectCardProps) {
  return (
    <article
      className={`group relative border border-line bg-surface p-6 sm:p-8 hover:border-accent/40 transition-[border-color,translate] duration-200 motion-safe:hover:-translate-y-0.5 ${
        featured ? 'md:col-span-2 md:grid md:grid-cols-12 md:gap-10' : wide ? 'md:col-span-2' : ''
      }`}
    >
      {/* Headline metric */}
      {project.metric && (
        <div className={featured ? 'md:col-span-4 mb-6 md:mb-0' : 'mb-6'}>
          <p className={`font-mono tracking-tight text-accent ${featured ? 'text-5xl lg:text-6xl' : 'text-4xl'}`}>
            {project.metric.value}
          </p>
          <p className="mt-1 text-sm text-muted">{project.metric.label}</p>
        </div>
      )}

      <div className={featured ? 'md:col-span-8' : ''}>
        <div className="mb-6">
          <div className="flex items-baseline justify-between gap-4 mb-2">
            <h3 className={`font-display font-semibold text-fg ${featured ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>
              {/* Stretched link: the whole card opens the case study */}
              <Link
                href={`/projects/${project.id}`}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent"
              >
                {project.name}
              </Link>
            </h3>
            <span className="font-mono text-xs text-muted shrink-0">
              {String(index + 1).padStart(2, '0')} · {project.type}
            </span>
          </div>
          <p className={`text-fg-2 ${featured ? 'text-lg' : ''}`}>{project.tagline}</p>
        </div>

        <ul className="flex flex-wrap gap-2 mb-6" aria-label="Tech stack">
          {project.techStack.map((tech) => (
            <li key={tech} className="text-xs px-2 py-1 bg-raised text-fg-2 border border-line">
              {tech}
            </li>
          ))}
        </ul>

        <ul className="space-y-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="text-sm text-fg-2 leading-relaxed pl-4 relative">
              <span className="absolute left-0 text-muted" aria-hidden="true">—</span>
              {highlight}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm font-medium text-accent">
          Architecture and details{' '}
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </p>
      </div>
    </article>
  );
}
