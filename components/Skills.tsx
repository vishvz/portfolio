import { skillGroups } from '@/data/projects';

export default function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32 px-6 lg:px-12 bg-surface">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16">
        <p className="lg:col-span-3 text-sm text-accent font-medium tracking-wide uppercase">
          Skills
        </p>

        <div className="lg:col-span-9">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-fg mb-12">
            The stack I ship with.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10 lg:gap-12">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-sm font-medium text-muted uppercase tracking-wider mb-4 pb-2 border-b border-line">
                  {group.label}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((skill) => {
                    const [name, detail] = skill.split(' (');
                    return (
                      <li key={skill} className="text-fg">
                        {name}
                        {detail && (
                          <span className="block text-sm text-muted">{detail.replace(/\)$/, '')}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
