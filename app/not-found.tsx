import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-md text-center">
        {/* 404 */}
        <h1 className="text-8xl font-bold text-accent mb-4">404</h1>

        {/* Satirical message */}
        <h2 className="text-2xl font-semibold text-fg mb-4">
          Well, this is awkward.
        </h2>

        <div className="space-y-4 text-fg-2 mb-8">
          <p>
            You&apos;ve found a page that doesn&apos;t exist.
            Impressive, really.
          </p>
          <p className="text-sm text-muted">
            I build systems that handle millions of requests,
            but apparently I couldn&apos;t handle this one URL.
          </p>
          <p className="text-sm text-muted">
            The irony is not lost on me.
          </p>
        </div>

        {/* Fake error log */}
        <div className="bg-surface border border-line p-4 mb-8 text-left font-mono text-xs">
          <p className="text-muted">{'// Error log:'}</p>
          <p className="text-red-400">Error: PAGE_NOT_FOUND</p>
          <p className="text-fg-2">at YourBrowser.navigate()</p>
          <p className="text-fg-2">at User.clickedSomething()</p>
          <p className="text-muted">{'// Have you tried turning it off and on again?'}</p>
        </div>

        {/* Back home */}
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-accent text-bg font-medium hover:bg-accent-2 press"
        >
          Take me home
        </Link>

        <p className="mt-4 text-xs text-muted">
          (Before I embarrass myself further)
        </p>
      </div>
    </main>
  );
}
