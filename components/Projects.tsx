import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm text-accent font-medium tracking-wide uppercase mb-6">Projects</p>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-fg mb-4 max-w-2xl">
          Selected systems I&apos;ve built.
        </h2>
        <p className="text-fg-2 text-lg mb-12 max-w-2xl">
          Client products I built at Netpair Infotech. Each project page shows the architecture and
          the problems I had to solve.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              featured={index === 0}
              // Featured takes a full row; if the rest is odd, the last card fills its row.
              wide={index === projects.length - 1 && (projects.length - 1) % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
