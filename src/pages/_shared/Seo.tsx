import { useSeo } from "./seo";

interface SeoProps {
  title: string;
  description: string;
  keywords?: string;
  noindex?: boolean;
}

/**
 * Thin wrapper around the central head manager so static pages keep their
 * existing props while all metadata is applied in one place.
 */
export default function Seo({ title, description, keywords, noindex }: SeoProps) {
  useSeo({ title, description, keywords, noindex });
  return null;
}