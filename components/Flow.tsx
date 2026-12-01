import type { Project } from '@/data/projects';

/** Architecture diagram: boxes left to right on desktop, top to bottom on phones. */
export default function Flow({ steps, note }: { steps: Project['flow']; note?: string }) {
  return (
    <figure>
      <ol className="flex flex-col lg:flex-row lg:items-stretch">
        {steps.map((step, i) => (
          <li key={step.label} className="flex flex-col lg:flex-row lg:items-center lg:flex-1 lg:min-w-0">
            {i > 0 && (
              <span
                className="self-center px-2 py-1 font-mono text-accent"
                aria-label={step.twoWay ? 'to and from' : 'to'}
              >
                <span className="lg:hidden" aria-hidden="true">{step.twoWay ? '↕' : '↓'}</span>
                <span className="hidden lg:inline" aria-hidden="true">{step.twoWay ? '↔' : '→'}</span>
              </span>
            )}
            <div className="flex-1 border border-line bg-raised px-4 py-3 text-center">
              <p className="text-sm font-medium text-fg">{step.label}</p>
              {step.note && <p className="mt-0.5 text-xs text-muted">{step.note}</p>}
            </div>
          </li>
        ))}
      </ol>
      {note && <figcaption className="mt-4 text-sm text-muted max-w-2xl">{note}</figcaption>}
    </figure>
  );
}
