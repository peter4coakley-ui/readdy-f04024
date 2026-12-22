import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Central, route-aware head manager.
 *
 * Every page routes its metadata through useSeo() so a route change always
 * replaces ALL managed values (title, description, keywords, canonical,
 * Open Graph, Twitter Card). Nothing can leak from the previous route.
 */

const FALLBACK_SITE_URL = "https://droneops4ullc.com";

export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || FALLBACK_SITE_URL
).replace(/\/+$/, "");

export const SITE_NAME = "Drone Ops 4U";

/** Existing absolute image already used by the site — never a placeholder. */
export const DEFAULT_SEO_IMAGE =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/21c7fe630c01185ba174e91e5330b798.jpeg?ogv=18scyju";

const DEFAULT_KEYWORDS =
  "drone photography El Paso, aerial videography El Paso, real estate drone photos, social media drone content, drone operations Texas, Drone Ops 4U";

const ROUTE_KEYWORDS: Record<string, string> = {
  "/": "drone photography El Paso, aerial photography and videography El Paso TX, real estate drone photos, Drone Ops 4U",
  "/about": "drone pilots El Paso TX, about Drone Ops 4U, aerial photography company El Paso, local drone operator West Texas",
  "/services": "drone services El Paso TX, aerial photography El Paso, real estate drone video, commercial drone marketing, construction progress drone, event drone coverage",
  "/commercial-drone-photography-el-paso": "commercial drone photography El Paso, commercial aerial video El Paso TX, drone photography for businesses El Paso, retail center drone video, golf course aerial photography",
  "/process": "drone shoot process El Paso, how drone photography works, aerial video editing turnaround, pre-flight planning drone",
  "/projects": "drone photography portfolio El Paso, aerial real estate photos El Paso, commercial aerial photography West Texas",
  "/contact": "contact Drone Ops 4U, free aerial quote El Paso, drone photography booking El Paso TX",
  "/faq": "drone photography FAQ El Paso, aerial videography questions, drone service area West Texas, drone delivery turnaround",
  "/blog": "drone photography blog El Paso, aerial video guides, drone marketing insights West Texas",
  "/blog/real-estate-drone-photography-cost-el-paso": "real estate drone photography cost El Paso, aerial photo pricing, real estate drone packages",
  "/blog/aerial-drone-video-cost-el-paso-tx": "aerial drone video cost El Paso, real estate drone video pricing, 4K aerial video price",
  "/blog/construction-site-drone-monitoring-el-paso-tx": "construction site drone monitoring El Paso, drone progress documentation, construction aerial time-lapse",
  "/blog/real-estate-drone-photography-sell-faster-el-paso": "real estate drone photography El Paso, sell a home faster aerial photos, listing photography",
  "/blog/commercial-drone-services-benefits": "commercial drone services El Paso, aerial marketing for businesses, commercial drone photography benefits",
  "/blog/drone-photography-cost-el-paso": "drone photography cost El Paso, aerial photography pricing, drone photo packages",
  "/blog/faa-part-107-licensed-drone-pilot-el-paso": "FAA Part 107 drone pilot El Paso, licensed drone operator, commercial drone rules",
  "/blog/drone-video-social-media-marketing": "drone video social media marketing, vertical drone clips, aerial content Instagram TikTok",
  "/blog/drone-roof-inspection-el-paso-tx": "drone roof inspection El Paso, aerial roof photos, commercial roof drone inspection",
  "/blog/drone-mapping-and-surveying": "drone mapping El Paso, aerial surveying, drone photogrammetry West Texas",
  "/blog/drone-photography-real-estate": "drone photography for real estate El Paso, aerial listing photos, real estate videography",
  "/blog/event-drone-coverage-el-paso": "event drone coverage El Paso, aerial event video, drone photography for events",
  "/blog/drone-photography-el-paso-vacation-rentals": "vacation rental drone photography, drone photography for Airbnb, short-term rental aerial photos, El Paso drone photography",
  "/blog/prepare-property-real-estate-drone-shoot-el-paso": "prepare for real estate drone photography El Paso, property prep checklist drone shoot, real estate aerial shoot",
  "/blog/aerial-photography-land-ranch-listings-west-texas": "drone photography land listings West Texas, ranch aerial photography, land listing drone photos",
  "/blog/drone-photography-apartment-complexes-el-paso": "drone photography for apartment complexes El Paso, multifamily aerial photography, commercial drone video",
};

export interface SeoInput {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  noindex?: boolean;
}

function normalizePath(pathname: string): string {
  const raw = pathname || "/";
  const trimmed = raw.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

function sameAttr(el: Element, attr: string, key: string): boolean {
  return el.getAttribute(attr) === key;
}

/**
 * Keeps exactly one tag per name/property and writes the value.
 * `preserveExisting` protects platform-managed social values on the home route.
 */
function upsertMeta(
  attr: "name" | "property",
  key: string,
  content: string,
  preserveExisting = false,
): void {
  const matches = Array.from(
    document.head.querySelectorAll<HTMLMetaElement>(`meta[${attr}="${key}"]`),
  );

  if (matches.length > 1) {
    matches.slice(1).forEach((el) => el.remove());
  }

  const existing = matches[0];
  if (existing) {
    if (preserveExisting && existing.getAttribute("content")) return;
    existing.setAttribute("content", content);
    return;
  }

  const el = document.createElement("meta");
  el.setAttribute(attr, key);
  el.setAttribute("content", content);
  document.head.appendChild(el);
}

function removeMeta(attr: "name" | "property", key: string): void {
  document.head
    .querySelectorAll(`meta[${attr}="${key}"]`)
    .forEach((el) => el.remove());
}

function upsertCanonical(href: string): void {
  const links = Array.from(
    document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
  );
  if (links.length > 1) {
    links.slice(1).forEach((el) => el.remove());
  }
  const existing = links[0];
  if (existing) {
    if (sameAttr(existing, "href", href)) return;
    existing.setAttribute("href", href);
    return;
  }
  const link = document.createElement("link");
  link.setAttribute("rel", "canonical");
  link.setAttribute("href", href);
  document.head.appendChild(link);
}

export function useSeo({
  title,
  description,
  keywords,
  image,
  noindex = false,
}: SeoInput): void {
  const location = useLocation();
  const path = normalizePath(location.pathname);

  useEffect(() => {
    const canonical = `${SITE_URL}${path === "/" ? "/" : path}`;
    const isHome = path === "/";
    const isArticle = path.startsWith("/blog/");
    const imageUrl = image || DEFAULT_SEO_IMAGE;
    const keywordSet = keywords || ROUTE_KEYWORDS[path] || DEFAULT_KEYWORDS;

    document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", keywordSet);
    upsertCanonical(canonical);

    // Home keeps whatever the project settings injected when values exist.
    upsertMeta("property", "og:title", title, isHome);
    upsertMeta("property", "og:description", description, isHome);
    upsertMeta("property", "og:image", imageUrl, isHome);
    upsertMeta("property", "og:image:alt", title, isHome);
    upsertMeta("property", "og:type", isArticle ? "article" : "website");
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_US");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title, isHome);
    upsertMeta("name", "twitter:description", description, isHome);
    upsertMeta("name", "twitter:image", imageUrl, isHome);
    upsertMeta("name", "twitter:image:alt", title, isHome);

    if (noindex) {
      upsertMeta("name", "robots", "noindex, follow");
    } else {
      removeMeta("name", "robots");
    }
  }, [title, description, keywords, image, noindex, path]);
}