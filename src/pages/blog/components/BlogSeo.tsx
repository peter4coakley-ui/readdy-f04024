import { useSeo } from "@/pages/_shared/seo";
import JsonLd from "@/pages/_shared/JsonLd";

interface BlogSeoProps {
  title: string;
  description: string;
  jsonLd?: object | object[];
}

export default function BlogSeo({ title, description, jsonLd }: BlogSeoProps) {
  useSeo({ title, description });

  if (!jsonLd) return null;

  return <JsonLd id="blog" data={jsonLd} />;
}