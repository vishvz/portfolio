import { experience, education } from '@/data/projects';

export default function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 px-6 lg:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16">
        <p className="lg:col-span-3 text-sm text-accent font-medium tracking-wide uppercase">
          Experience
        </p>

        <div className="lg:col-span-9 max-w-3xl">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-fg mb-12">
            Where I&apos;ve worked.
          </h2>

          <ol className="space-y-12">
            {experience.map((job) => (
              <li key={job.org + job.period}>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
                  <h3 className="font-display text-xl font-semibold text-fg">
                    {job.role} <span className="text-fg-2 font-normal">at {job.org}</span>
                  </h3>
                  <p className="font-mono text-sm text-muted shrink-0">{job.period}</p>
                </div>
                <ul className="space-y-2">
                  {job.points.map((point) => (
                    <li key={point} className="text-fg-2 leading-relaxed pl-4 relative">
                      <span className="absolute left-0 text-muted" aria-hidden="true">—</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="mt-12 pt-8 border-t border-line flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <p className="text-fg">
              {education.degree}
              <span className="block text-sm text-muted">{education.org}</span>
            </p>
            <p className="font-mono text-sm text-muted shrink-0">{education.period}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
