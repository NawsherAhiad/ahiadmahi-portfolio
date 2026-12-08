import type { MetadataRoute } from "next";
import { groups } from "@/components/navigation";
export default function sitemap(): MetadataRoute.Sitemap {
  return groups.flatMap((group) =>
    group.items.map((item) => ({
      url: `https://ahiadchowdhury.me${item.href}`,
    })),
  );
}
