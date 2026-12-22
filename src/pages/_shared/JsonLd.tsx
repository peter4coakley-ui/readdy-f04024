import { useEffect } from "react";

interface JsonLdProps {
  /** One schema object or a list of schema objects. */
  data: object | object[];
  /** Unique key so separate component instances do not clash. */
  id: string;
}

/**
 * Injects Schema.org JSON-LD into <head> and cleans it up on unmount.
 * Deliberately separate from the head manager that owns title/OG/Twitter tags.
 */
export default function JsonLd({ data, id }: JsonLdProps) {
  const payload = JSON.stringify(Array.isArray(data) ? data : [data]);

  useEffect(() => {
    const items: object[] = JSON.parse(payload) as object[];
    const attribute = `data-jsonld-${id}`;
    const nodes = items.map((item) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute(attribute, "true");
      script.text = JSON.stringify(item);
      document.head.appendChild(script);
      return script;
    });

    return () => {
      nodes.forEach((node) => node.remove());
    };
  }, [payload, id]);

  return null;
}