import { siteConfig, skillGroups, experience } from '@/data/projects';
import { siteUrl, personId, siteDescription, contentUpdated, siteName } from '@/lib/site';

/** Renders one or more schema.org objects as a JSON-LD script. */
export function JsonLdScript({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // `<` escaped so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }}
    />
  );
}

/** Home page: Person, WebSite and ProfilePage. */
export default function JsonLd() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: siteConfig.name,
    alternateName: ['Vishvajeet', 'Vishvajeet Zala', 'vishvz', 'Vishvajeetsinh'],
    url: siteUrl,
    email: `mailto:${siteConfig.email}`,
    jobTitle: siteConfig.title,
    description: siteConfig.tagline,
    worksFor: { '@type': 'Organization', name: experience[0].org },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Government Engineering College, Modasa' },
    address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressCountry: 'IN' },
    sameAs: [siteConfig.github, siteConfig.linkedin],
    knowsAbout: [
      ...skillGroups.flatMap((g) => g.items.map((i) => i.split(' (')[0])),
      'Backend Development',
      'Full-Stack Development',
      'Healthcare Software',
      'IoT Systems',
    ],
  };

  return (
    <JsonLdScript
      data={[
        person,
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          name: siteName,
          alternateName: ['Vishvajeet Zala', 'vishvz'],
          url: siteUrl,
          description: siteDescription,
          author: { '@id': personId },
          inLanguage: 'en',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: siteUrl,
          mainEntity: { '@id': personId },
          dateCreated: '2024-01-01',
          dateModified: contentUpdated,
        },
      ]}
    />
  );
}
