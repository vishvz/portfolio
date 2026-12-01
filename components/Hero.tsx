import { siteConfig } from '@/data/projects';

export default function Hero() {
  return (
    <section className="min-h-svh flex items-center px-6 lg:px-12 pt-24 pb-16">
      <div className="max-w-6xl mx-auto w-full">
        <h1 className="mb-8">
          <span
            className="enter block font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold tracking-tight text-fg leading-[1.02] mb-4"
            style={{ '--i': 0 } as React.CSSProperties}
          >
            {siteConfig.name}
          </span>
          <span
            className="enter block text-xl sm:text-2xl lg:text-3xl text-fg-2 font-medium"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            {siteConfig.title}
            <span className="text-muted"> · {siteConfig.location}</span>
          </span>
        </h1>

        <p
          className="enter text-lg lg:text-xl text-fg-2 max-w-2xl mb-10 leading-relaxed"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          {siteConfig.intro}
        </p>

        <div
          className="enter flex flex-col sm:flex-row sm:items-center gap-4 mb-16 lg:mb-20"
          style={{ '--i': 3 } as React.CSSProperties}
        >
          <a
            href="#projects"
            data-track="hero_projects"
            className="press inline-flex items-center justify-center px-6 py-3.5 bg-accent text-bg font-medium hover:bg-accent-2"
          >
            View projects
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            data-track="email_click"
            className="press inline-flex items-center justify-center px-6 py-3.5 border border-line text-fg font-medium hover:border-accent hover:text-accent"
          >
            Email me
          </a>
          {siteConfig.openToWork && (
            <span className="inline-flex items-center gap-2 text-sm text-fg-2 sm:ml-2">
              <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Open to opportunities
            </span>
          )}
        </div>

        {/* Proof strip: real numbers from shipped work */}
        <dl
          className="enter grid grid-cols-1 sm:grid-cols-3 border-t border-line"
          style={{ '--i': 4 } as React.CSSProperties}
        >
          {siteConfig.proof.map((item) => (
            <div key={item.label} className="flex flex-col-reverse pt-6 pb-2 sm:pr-6">
              <dt className="mt-1 text-sm text-muted">{item.label}</dt>
              <dd className="font-mono text-3xl lg:text-4xl text-fg tracking-tight">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
