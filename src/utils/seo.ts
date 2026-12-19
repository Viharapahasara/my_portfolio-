import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SEO_CONFIG,
  SKILL_GROUPS,
  getSocialProfiles,
  type PortfolioSection,
  type ProjectItem,
} from '../data/portfolioData';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function buildStructuredData(baseUrl: string) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const socialUrls = getSocialProfiles().map((s) => s.url);
  const avatarAbsUrl = SEO_CONFIG.ogImagePath.startsWith('http')
    ? SEO_CONFIG.ogImagePath
    : `${cleanBase}${SEO_CONFIG.ogImagePath}`;

  const knowsAbout = Array.from(
    new Set([
      ...SKILL_GROUPS.flatMap((g) => g.items),
      'Mobile App Development',
      'Web Development',
      'UI/UX Design',
      'Machine Learning',
    ]),
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${cleanBase}/#person`,
        name: PROFILE.name,
        alternateName: ['Vihara', 'Viharapahasara'],
        jobTitle: PROFILE.role,
        description: PROFILE.summary,
        url: cleanBase,
        image: avatarAbsUrl,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone.replace(/\s+/g, ''),
        address: {
          '@type': 'PostalAddress',
          addressLocality: SEO_CONFIG.city,
          addressCountry: SEO_CONFIG.countryCode,
        },
        sameAs: socialUrls,
        knowsAbout,
        alumniOf: EDUCATION.map((e) => ({
          '@type': 'EducationalOrganization',
          name: e.institution,
        })),
        hasOccupation: [
          {
            '@type': 'Occupation',
            name: 'Student',
            occupationLocation: {
              '@type': 'City',
              name: SEO_CONFIG.city,
            },
          },
          {
            '@type': 'Occupation',
            name: 'Freelance Software & Mobile App Developer',
            occupationLocation: {
              '@type': 'City',
              name: SEO_CONFIG.city,
            },
            skills: knowsAbout.join(', '),
          },
        ],
        workExample: PROJECTS.map((p) => ({
          '@type': 'CreativeWork',
          name: p.title,
          description: p.summary,
          keywords: p.stack.join(', '),
          url: p.liveUrl || p.repoUrl || cleanBase,
        })),
        ...(EXPERIENCES[0]
          ? {
              worksFor: {
                '@type': 'Organization',
                name: 'Independent Freelance',
              },
            }
          : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${cleanBase}/#website`,
        name: SEO_CONFIG.siteName,
        url: cleanBase,
        description: SEO_CONFIG.defaultDescription,
        inLanguage: 'en',
        publisher: {'@id': `${cleanBase}/#person`},
      },
      {
        '@type': 'ProfilePage',
        '@id': `${cleanBase}/#profilepage`,
        url: cleanBase,
        name: SEO_CONFIG.defaultTitle,
        description: SEO_CONFIG.defaultDescription,
        isPartOf: {'@id': `${cleanBase}/#website`},
        mainEntity: {'@id': `${cleanBase}/#person`},
        dateModified: `${PROFILE.year}-12-19`,
      },
      {
        '@type': 'ItemList',
        '@id': `${cleanBase}/#projects`,
        name: `${PROFILE.name} — Featured Projects`,
        itemListElement: PROJECTS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.title,
          description: p.summary,
          url: p.liveUrl || p.repoUrl || cleanBase,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${cleanBase}/#faq`,
        mainEntity: SEO_CONFIG.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function applySectionSeo(
  section: PortfolioSection,
  selectedProject?: ProjectItem | null,
) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const baseOrigin = (SEO_CONFIG.siteUrl || window.location.origin).replace(/\/+$/, '');
  const canonicalUrl = `${baseOrigin}/`;
  const imageUrl = SEO_CONFIG.ogImagePath.startsWith('http')
    ? SEO_CONFIG.ogImagePath
    : `${baseOrigin}${SEO_CONFIG.ogImagePath}`;

  let title = SEO_CONFIG.sectionMeta[section].title;
  let description = SEO_CONFIG.sectionMeta[section].description;

  if (selectedProject) {
    title = `${selectedProject.title} — ${PROFILE.name}`;
    description = selectedProject.summary.slice(0, 158);
  }

  document.title = title;
  upsertCanonical(canonicalUrl);
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', imageUrl);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', imageUrl);

  let script = document.getElementById('seo-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'seo-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(buildStructuredData(baseOrigin));
}
