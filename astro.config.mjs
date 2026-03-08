import { defineConfig } from "astro/config";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import markdoc from "@astrojs/markdoc";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import keystatic from "@keystatic/astro";
import robotsTxt from "astro-robots-txt";
import icon from "astro-icon";

const SITE_URL = (process.env.PUBLIC_SITE_URL ?? "https://buildframe-astro-private.vercel.app").replace(
  /\/$/,
  "",
);
const BUILD_DATE_ISO = new Date().toISOString();

const EXCLUDED_ROUTE_PATTERNS = [
  /^\/404\/?$/,
  /^\/(en|el)\/404\/?$/,
  /^\/keystatic(\/|$)/,
  /^\/admin(\/|$)/,
  /^\/preview(\/|$)/,
  /^\/api(\/|$)/,
  /^\/thank-you\/?$/,
  /^\/form-success\/?$/,
];

const isExcludedPath = (pathname) =>
  EXCLUDED_ROUTE_PATTERNS.some((pattern) => pattern.test(pathname));

const toIsoDate = (value) => {
  if (!value) return BUILD_DATE_ISO;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? BUILD_DATE_ISO : date.toISOString();
};

const extractYamlField = (content, key) => {
  const match = content.match(new RegExp(`^${key}:\\s*['\"]?([^'\"\\n]+)['\"]?`, "m"));
  return match?.[1]?.trim();
};

const buildLastmodPathMap = () => {
  const map = new Map();
  const scopedCollections = ["projects", "services"];
  const locales = ["en", "el"];

  for (const collection of scopedCollections) {
    for (const locale of locales) {
      const dir = join(process.cwd(), "src", "content", collection, locale);
      let files = [];
      try {
        files = readdirSync(dir).filter((file) => file.endsWith(".yaml"));
      } catch {
        files = [];
      }

      for (const file of files) {
        const filePath = join(dir, file);
        const raw = readFileSync(filePath, "utf8");
        const slug = extractYamlField(raw, "slug");
        if (!slug) continue;

        const updatedAt = extractYamlField(raw, "updatedAt");
        const pubDate = extractYamlField(raw, "pubDate");
        const lastmod = toIsoDate(updatedAt ?? pubDate);

        map.set(`/${locale}/${collection}/${slug}/`, lastmod);
      }
    }
  }

  return map;
};

const lastmodByPath = buildLastmodPathMap();

const normalizePath = (pathname) => {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
};

const getSitemapMeta = (pathname) => {
  const normalized = normalizePath(pathname);

  if (normalized === "/" || /^\/(en|el)\/$/.test(normalized)) {
    return { changefreq: "daily", priority: 1.0 };
  }

  const isCore = [
    /^\/(en|el)\/(about|services|projects|contact|calculator|privacy)\/?$/,
    /^\/(en|el)\/?$/,
  ].some((pattern) => pattern.test(normalized));

  if (isCore) {
    return { changefreq: "monthly", priority: 0.8 };
  }

  const isContentDetail = /^\/(en|el)\/(services|projects)\/[^/]+\/?$/.test(normalized);
  if (isContentDetail) {
    return { changefreq: "weekly", priority: 0.6 };
  }

  return { changefreq: "monthly", priority: 0.5 };
};

export default defineConfig({
  site: SITE_URL,

  i18n: {
    locales: ["el", "en"],
    defaultLocale: "el",
    routing: {
      prefixDefaultLocale: true,
      fallbackType: "rewrite",
    },
  },

  integrations: [
    react(),
    markdoc(),
    keystatic(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !isExcludedPath(pathname);
      },
      i18n: {
        locales: {
          en: "en-US",
          el: "el-GR",
        },
        defaultLocale: "el",
        prefixDefaultLocale: true,
      },
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        const normalized = normalizePath(pathname);
        const { changefreq, priority } = getSitemapMeta(normalized);

        return {
          ...item,
          changefreq,
          priority,
          lastmod: lastmodByPath.get(normalized) ?? BUILD_DATE_ISO,
        };
      },
    }),
    robotsTxt({
      sitemap: `${SITE_URL}/sitemap-index.xml`,
      policy: [
        {
          userAgent: "*",
          allow: "/",
          disallow: ["/keystatic/", "/admin/", "/preview/", "/api/", "/404"],
        },
      ],
    }),
    icon(),
  ],

  adapter: vercel(),
});
