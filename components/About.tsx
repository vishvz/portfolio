export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16">
        <p className="lg:col-span-3 text-sm text-accent font-medium tracking-wide uppercase">
          About
        </p>

        <div className="lg:col-span-9 max-w-3xl">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-fg mb-8">
            Backend first, end to end.
          </h2>
          <div className="space-y-5 text-lg text-fg-2 leading-relaxed">
            <p>
              I&apos;m a full-stack engineer on the MERN stack, and most of my work runs in
              healthcare, IoT and enterprise systems, where a lost message or a double booking
              costs someone real money.
            </p>
            <p>
              I own features from schema and APIs to React, Next.js and Electron screens and the
              deploy. I&apos;ve split monoliths into services, isolated tenants&apos; data, and kept
              bookings consistent under concurrent load. Cursor and Claude speed me up; I still
              read every line they write.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
