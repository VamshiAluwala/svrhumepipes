import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products } from "@/data/products";
import { locations } from "@/data/locations";
import { guides } from "@/data/guides";

// Date each page's content last changed. Bump the entry when you edit that page.
const updated = {
  home: "2026-11-10",
  te: "2026-10-20",
  products: "2026-11-10",
  about: "2026-11-10",
  gallery: "2026-10-20",
  contact: "2026-11-10",
  locations: "2026-11-10",
  guides: "2026-11-10",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: string, priority: number) => ({ url: `${site.url}${path}`, lastModified, priority });
  return [
    page("/", updated.home, 1.0),
    page("/te", updated.te, 0.8),
    page("/products", updated.products, 0.9),
    ...products.map((p) => page(`/products/${p.slug}`, updated.products, 0.85)),
    page("/about", updated.about, 0.7),
    page("/gallery", updated.gallery, 0.6),
    page("/contact", updated.contact, 0.8),
    ...locations.map((l) => page(`/hume-pipes/${l.slug}`, updated.locations, 0.8)),
    page("/guides", updated.guides, 0.7),
    ...guides.map((g) => page(`/guides/${g.slug}`, g.updated, 0.7)),
  ];
}
