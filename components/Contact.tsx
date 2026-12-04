import { siteConfig } from '@/data/projects';
import CopyButton from './CopyButton';
import ShareButton from './ShareButton';

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-40 px-6 lg:px-12 bg-surface">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm text-accent font-medium tracking-wide uppercase mb-6">Contact</p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight text-fg leading-[1.05] mb-8 max-w-4xl">
          Have a system that has to stay up? Let&apos;s talk.
        </h2>

        <p className="text-fg-2 text-lg mb-10 max-w-xl">
          I&apos;m open to full-stack engineering roles and consulting work, and always happy
          to hear about a hard technical problem.
        </p>

        {/* Email shown as text: not every visitor has a mail client set up */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          <a
            href={`mailto:${siteConfig.email}`}
            data-track="email_click"
            className="font-mono text-lg sm:text-2xl text-fg underline decoration-line underline-offset-8 hover:decoration-accent transition-colors break-all"
          >
            {siteConfig.email}
          </a>
          <CopyButton value={siteConfig.email} label="Copy email" track="email_copy" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener"
            data-track="resume_view"
            className="press inline-flex items-center justify-center px-8 py-4 bg-fg text-bg font-medium hover:bg-[#D4D4D4]"
          >
            View resume
          </a>
          <div className="flex flex-wrap gap-x-8 text-sm">
            <a
              href={siteConfig.resumePath}
              download
              data-track="resume_download"
              className="inline-flex items-center min-h-11 text-muted hover:text-fg transition-colors"
            >
              Download PDF
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-11 text-muted hover:text-fg transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-11 text-muted hover:text-fg transition-colors"
            >
              GitHub
            </a>
            <ShareButton
              title="Vishvajeetsinh Zala | Full-Stack Software Engineer"
              text="Full-Stack Software Engineer portfolio"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
