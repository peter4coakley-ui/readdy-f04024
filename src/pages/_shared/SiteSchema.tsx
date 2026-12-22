import { useLocation } from "react-router-dom";
import JsonLd from "./JsonLd";
import { SITE_NAME, SITE_URL } from "./seo";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Drone Ops 4U LLC",
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  description:
    "Professional aerial photography and videography services for real estate, social media, and commercial properties in El Paso, Texas.",
  email: "hello@droneops4u.com",
  areaServed: [
    { "@type": "City", name: "El Paso" },
    { "@type": "AdministrativeArea", name: "West Texas" },
  ],
  sameAs: ["https://www.instagram.com/droneops4u/"],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-US",
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#service`,
  serviceType: "Aerial Photography and Videography",
  name: "Drone Ops 4U Aerial Photography & Videography Services",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "City", name: "El Paso" },
  description:
    "Drone Ops 4U provides professional aerial photography and videography services in El Paso, Texas, including real estate photography, social media content, commercial property shoots, construction progress monitoring, and event coverage.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Aerial Photography & Videography Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Real Estate Aerial Photography" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Real Estate Aerial Videography" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Social Media Drone Content" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Commercial Property Drone Photography" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Construction Site Drone Monitoring" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Event Drone Coverage" },
      },
    ],
  },
};

const PAGE_TYPES: Record<string, { type: string; name: string }> = {
  "/about": { type: "AboutPage", name: "About Drone Ops 4U" },
  "/services": { type: "WebPage", name: "Drone Services in El Paso, TX" },
  "/projects": { type: "CollectionPage", name: "Drone Photography Portfolio" },
  "/process": { type: "WebPage", name: "Our Process" },
  "/contact": { type: "ContactPage", name: "Contact Drone Ops 4U" },
  "/faq": { type: "WebPage", name: "Frequently Asked Questions" },
  "/blog": { type: "CollectionPage", name: "Drone Ops 4U Blog" },
};

export default function SiteSchema() {
  const location = useLocation();
  const raw = (location.pathname || "/").replace(/\/+$/, "");
  const path = raw === "" ? "/" : raw;
  const page = PAGE_TYPES[path];

  const graphs: object[] = [organization, website, service];

  if (page) {
    graphs.push({
      "@context": "https://schema.org",
      "@type": page.type,
      "@id": `${SITE_URL}${path}${path === "/" ? "" : "/"}#webpage`,
      url: `${SITE_URL}${path === "/" ? "/" : path}`,
      name: page.name,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    });
  }

  return <JsonLd id="site" data={graphs} />;
}