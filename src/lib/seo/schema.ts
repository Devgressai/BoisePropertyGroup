import { site, isSet, hasAddress } from "@/data/site";

type Source = { title: string; url: string; publisher: string };
type Law = { name: string; url: string; jurisdiction: string };

/** CreativeWork citations: the sources listed in the page's evidence appendix. */
const citationNodes = (sources: Source[]) =>
  sources.map((s) => ({
    "@type": "CreativeWork",
    name: s.title,
    url: s.url,
    publisher: { "@type": "Organization", name: s.publisher },
  }));

/** Legislation the visible body cites, each linked in the text to the same url. */
const lawNodes = (laws: Law[]) =>
  laws.map((l) => ({
    "@type": "Legislation",
    name: l.name,
    legislationIdentifier: l.name,
    legislationJurisdiction: l.jurisdiction,
    url: l.url,
  }));

/**
 * Structured data must reflect VISIBLE, TRUE content.
 *
 * No claimed address, telephone, rating, review count or award that does not
 * exist. Fields are omitted entirely when unset rather than emitted empty —
 * an empty `telephone` is a worse signal than no `telephone`.
 */
export function organizationSchema() {
  const node: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: `Direct cash buyer of houses, land and commercial property in ${site.market.county}, ${site.market.state}. Buys with its own capital, in any condition.`,
    logo: `${site.url}/icon.svg`,
    // Topics the site's sourced guides cover, so the entity is tied to them.
    knowsAbout: [
      "Selling inherited and probate property in Idaho",
      "Idaho foreclosure and property tax delinquency",
      "Idaho seller disclosure",
      "Selling rental property with tenants in Idaho",
      "Manufactured homes as real property in Idaho",
      "Ada County zoning and land use",
      "Utilities and liens at closing in Ada County",
    ],
    areaServed: site.market.cities.map((c) => ({
      "@type": "City",
      name: `${c}, ${site.market.state}`,
    })),
  };
  if (isSet(site.legalEntity)) node.legalName = site.legalEntity;
  if (isSet(site.phone)) {
    node.telephone = site.phone;
    // The same number printed in the header, footer and hero.
    node.contactPoint = {
      "@type": "ContactPoint",
      telephone: site.phoneHref.replace("tel:", ""),
      contactType: "sales",
      areaServed: "US-ID",
      availableLanguage: "English",
    };
  }
  if (isSet(site.email)) node.email = site.email;
  if (hasAddress) {
    node.address = {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    };
  }
  return node;
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${site.url}${item.href}` } : {}),
    })),
  };
}

/** Assembles a connected @graph rather than disconnected blobs. */
export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/**
 * Structured data for a commercial asset page.
 *
 * Deliberately modest. It says what the page is ABOUT and lists the sources it
 * cites, both of which are visible on the page. It does NOT emit a Service, an
 * Offer, a Product or an AggregateRating, because we have no transaction
 * history and structured data is exactly where an unearned claim slips past
 * review — nobody proofreads JSON-LD.
 *
 * It also carries no valuation statement of any kind. See
 * research/commercial/COMMERCIAL-VALUATION-EDUCATION-MODEL.md §6.
 */
export function commercialPageSchema({
  slug,
  title,
  description,
  about,
  sources,
  updated,
}: {
  slug: string;
  title: string;
  description: string;
  updated?: string;
  about: string;
  sources: { title: string; url: string; publisher: string }[];
}) {
  return {
    "@type": "WebPage",
    "@id": `${site.url}/commercial/${slug}#webpage`,
    url: `${site.url}/commercial/${slug}`,
    name: title,
    description,
    ...(updated ? { dateModified: updated } : {}),
    inLanguage: "en-US",
    isPartOf: { "@id": `${site.url}/#website` },
    publisher: { "@id": `${site.url}/#organization` },
    about: { "@type": "Thing", name: about },
    // Every source is a visible link in the page's evidence block.
    citation: sources.map((s) => ({
      "@type": "CreativeWork",
      name: s.title,
      url: s.url,
      publisher: { "@type": "Organization", name: s.publisher },
    })),
  };
}

/**
 * A WebPage node for every page, tied into the site graph by @id.
 *
 * Before this only the four commercial pages said what they were; the rest
 * emitted Organization + WebSite and nothing about themselves, so an answer
 * engine had no machine-readable date, breadcrumb or page identity to cite.
 */
export function webPageSchema({
  path,
  name,
  description,
  updated,
  type = "WebPage",
  citation,
  mentions,
}: {
  path: string;
  name: string;
  description?: string;
  updated?: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
  citation?: Source[];
  mentions?: Law[];
}) {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    ...(updated ? { dateModified: updated } : {}),
    inLanguage: "en-US",
    isPartOf: { "@id": `${site.url}/#website` },
    publisher: { "@id": `${site.url}/#organization` },
    ...(citation?.length ? { citation: citationNodes(citation) } : {}),
    ...(mentions?.length ? { mentions: lawNodes(mentions) } : {}),
  };
}

/**
 * Article for a guide. Author is the ORGANIZATION: the owner chose to keep the
 * site anonymous (2026-09-13), and a schema author that names no visible person
 * is the honest form. Dates are the same values printed on the page. Citations
 * are the sources listed in the page's own evidence appendix.
 */
export function articleSchema({
  path,
  headline,
  description,
  published,
  updated,
  sources,
  mentions = [],
}: {
  path: string;
  headline: string;
  description: string;
  published: string;
  updated: string;
  sources: Source[];
  mentions?: Law[];
}) {
  const url = `${site.url}${path}`;
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    datePublished: published,
    dateModified: updated,
    inLanguage: "en-US",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    image: `${site.url}/og.jpg`,
    citation: citationNodes(sources),
    ...(mentions.length ? { mentions: lawNodes(mentions) } : {}),
  };
}

/**
 * Service: what the business does, where, and who provides it (2026-11-13).
 *
 * It names the service and its area and nothing else. No Offer, price, rating
 * or review: there is no published price and no transaction record to cite.
 * Every field restates something printed on the page that carries it.
 */
export function serviceSchema({ path, name, description, area }: { path: string; name: string; description?: string; area?: string }) {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: "Direct purchase of real property from owners",
    ...(description ? { description } : {}),
    url,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: area
      ? { "@type": "City", name: area }
      : { "@type": "AdministrativeArea", name: `${site.market.county}, ${site.market.state}` },
  };
}

/**
 * FAQPage for questions and answers that are printed, in full, on the page.
 * Emitted for machine readers. Google stopped showing FAQ rich results in
 * 2026, so this is not there to win one.
 */
export function faqSchema(path: string, items: { q: string; a: string }[]) {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
}

/** ItemList for a hub: the pages it lists, in the order it lists them. */
export function itemListSchema(path: string, items: { name: string; href: string }[]) {
  return {
    "@type": "ItemList",
    "@id": `${site.url}${path}#list`,
    itemListElement: items.map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.name,
      url: `${site.url}${x.href}`,
    })),
  };
}
