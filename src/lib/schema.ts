// Builds the hidden "structured data" (JSON-LD) that tells search engines and AI tools what each page is.
// All facts come from the clinic facts file (src/site.ts), never typed again here.
import { clinic, shownTitle, type Doctor } from '../site';

const abs = (path: string) => new URL(path, clinic.url).toString();
export const ids = {
  clinic: `${clinic.url}/#clinic`,
  site: `${clinic.url}/#website`,
  doctor: (d: Doctor) => `${clinic.url}/#${d.slug}`,
};

export function clinicNode(logoUrl: string) {
  const a = clinic.address;
  return {
    '@type': 'MedicalClinic',
    '@id': ids.clinic,
    name: clinic.name,
    url: clinic.url + '/',
    description: clinic.description,
    logo: logoUrl,
    image: logoUrl,
    telephone: clinic.phone,
    email: clinic.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${a.unit} ${a.building}, ${a.street}`,
      addressLocality: a.city,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    openingHoursSpecification: clinic.hours
      .filter((h) => h.opens)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.schemaDays,
        opens: h.opens,
        closes: h.closes,
      })),
    areaServed: { '@type': 'Country', name: 'Singapore' },
    sameAs: clinic.sameAs,
  };
}

export function doctorNode(d: Doctor, photoUrl?: string) {
  const title = shownTitle(d);
  // Visible profile links plus the search-only ones (never shown on the page).
  const sameAsAll = [...(d.sameAs ?? []), ...(d.searchOnlySameAs ?? [])];
  return {
    '@type': ['Physician', 'Person'],
    '@id': ids.doctor(d),
    name: d.name,
    ...(title ? { jobTitle: title } : {}),
    ...(photoUrl ? { image: photoUrl } : {}),
    ...(d.languages?.length ? { knowsLanguage: d.languages } : {}),
    ...(sameAsAll.length ? { sameAs: sameAsAll } : {}),
    parentOrganization: { '@id': ids.clinic },
    worksFor: { '@id': ids.clinic },
  };
}

export function websiteNode() {
  return { '@type': 'WebSite', '@id': ids.site, url: clinic.url + '/', name: clinic.name, inLanguage: clinic.language, publisher: { '@id': ids.clinic } };
}

export function breadcrumbNode(trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.path) })),
  };
}

export function webPageNode(o: { path: string; title: string; description: string; type?: string; updated?: Date; reviewed?: Date; author?: Doctor | null; mainEntity?: string }) {
  return {
    '@type': o.type ?? 'WebPage',
    '@id': abs(o.path) + '#webpage',
    url: abs(o.path),
    name: o.title,
    description: o.description,
    inLanguage: clinic.language,
    isPartOf: { '@id': ids.site },
    about: { '@id': ids.clinic },
    ...(o.mainEntity ? { mainEntity: { '@id': o.mainEntity } } : {}),
    ...(o.updated ? { dateModified: o.updated.toISOString().slice(0, 10) } : {}),
    ...(o.reviewed ? { lastReviewed: o.reviewed.toISOString().slice(0, 10) } : {}),
    ...(o.author ? { author: { '@id': ids.doctor(o.author) }, reviewedBy: { '@id': ids.doctor(o.author) } } : {}),
  };
}
