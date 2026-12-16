import type { MetadataRoute } from "next";
import { ARTICLES } from "@/content/articles";
import { CASE_STUDIES } from "@/content/case-studies";
import { PRIMARY_NAV } from "@/content/navigation";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseRoutes = PRIMARY_NAV.map((item) => ({
    url: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "weekly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const caseStudyRoutes = CASE_STUDIES.map((study) => ({
    url: `${siteConfig.url}/case-studies/${study.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${siteConfig.url}/blog/${article.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...baseRoutes, ...caseStudyRoutes, ...articleRoutes];
}
