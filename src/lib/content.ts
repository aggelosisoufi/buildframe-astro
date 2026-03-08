import { getCollection, getEntry } from "astro:content";
import type { CollectionEntry } from "astro:content";
import type {
  FooterData,
  GlobalData,
  HomeData,
  NavigationData,
  ProjectData,
  ServiceData,
  Locale,
} from "src/types/content";

const serviceCollectionByLocale: Record<Locale, "servicesEn" | "servicesEl"> = {
  en: "servicesEn",
  el: "servicesEl",
};

const projectCollectionByLocale: Record<Locale, "projectsEn" | "projectsEl"> = {
  en: "projectsEn",
  el: "projectsEl",
};

export const getGlobal = async (locale: Locale) => {
  const entry = await getEntry("global", locale);
  return entry?.data as GlobalData;
};

export const getFooter = async (locale: Locale) => {
  const entry = await getEntry("footer", locale);
  return entry?.data as FooterData;
};

export const getSiteSettings = async (locale: Locale) => {
  const [global, footer, home, about, contact, calculator] = await Promise.all([
    getGlobal(locale),
    getFooter(locale),
    getHome(locale),
    getAbout(locale),
    getContact(locale),
    getCalculator(locale),
  ]);

  return {
    ...global,
    footer,
    pages: {
      home: {
        heroEyebrow: home?.heroEyebrow ?? "",
        heroTitle: home?.heroTitle ?? "",
        heroText: home?.heroText ?? "",
        heroPrimaryCtaLabel: home?.heroPrimaryCtaLabel ?? "",
        heroPrimaryCtaHref: home?.heroPrimaryCtaHref ?? "",
        heroSecondaryCtaLabel: home?.heroSecondaryCtaLabel ?? "",
        heroSecondaryCtaHref: home?.heroSecondaryCtaHref ?? "",
        servicesIntro: home?.servicesIntro ?? "",
        projectsIntro: home?.projectsIntro ?? "",
        workTitle: home?.workTitle ?? "",
        founder: home?.founder,
        stats: home?.stats ?? [],
        aboutScroller: home?.aboutScroller,
      },
      services: {
        title: global?.ui?.servicesLabel ?? "",
        intro: home?.servicesIntro ?? "",
        ctaLabel: global?.ui?.viewServiceLabel ?? "",
      },
      projects: {
        title: global?.ui?.projectsLabel ?? "",
        intro: home?.projectsIntro ?? "",
        ctaLabel: global?.ui?.viewProjectLabel ?? "",
      },
      about: {
        title: about?.title ?? global?.ui?.aboutLabel ?? "",
        intro: about?.intro ?? "",
        body: about?.body ?? "",
        values: about?.values ?? [],
      },
      contact: {
        title: contact?.title ?? global?.ui?.contactLabel ?? "",
        intro: contact?.intro ?? "",
        formTitle: contact?.formTitle ?? "",
        heroMedia: contact?.heroMedia,
        panelImage: contact?.panelImage,
      },
      calculator: {
        title: calculator?.title ?? global?.ui?.calculatorLabel ?? "",
        intro: calculator?.intro ?? "",
      },
    },
  };
};

export const getHome = async (locale: Locale) => {
  const entry = await getEntry("home", locale);
  return entry?.data as HomeData;
};

export const getAbout = async (locale: Locale) => {
  const entry = await getEntry("about", locale);
  return entry?.data;
};

export const getContact = async (locale: Locale) => {
  const entry = await getEntry("contact", locale);
  return entry?.data;
};

export const getCalculator = async (locale: Locale) => {
  const entry = await getEntry("calculator", locale);
  return entry?.data;
};

export const getNavigation = async (locale: Locale) => {
  const entry = await getEntry("navigation", locale);
  return entry?.data as NavigationData;
};

export const getLegal = async (locale: Locale) => {
  const entry = await getEntry("legal", locale);
  return entry?.data;
};

export const getServices = async (
  locale: Locale = "en",
  options?: { publishedOnly?: boolean },
) => {
  const collection = serviceCollectionByLocale[locale];
  const entries = await getCollection(collection, ({ data }) => {
    if (!options?.publishedOnly) return true;
    return data.status === "published";
  });

  return entries as CollectionEntry<"servicesEn">[] | CollectionEntry<"servicesEl">[];
};

export const getServiceStaticPaths = async (locale: Locale) => {
  const services = await getServices(locale, { publishedOnly: true });
  return services.map((service) => ({
    params: { slug: service.data.slug },
  }));
};

export const getProjects = async (
  locale: Locale = "en",
  options?: { publishedOnly?: boolean },
) => {
  const collection = projectCollectionByLocale[locale];
  const entries = await getCollection(collection, ({ data }) => {
    if (!options?.publishedOnly) return true;
    return data.status === "published";
  });

  return entries as CollectionEntry<"projectsEn">[] | CollectionEntry<"projectsEl">[];
};

export const getProjectStaticPaths = async (locale: Locale) => {
  const projects = await getProjects(locale, { publishedOnly: true });
  return projects.map((project) => ({
    params: { slug: project.data.slug },
  }));
};

export const mapServiceSummary = (
  service: CollectionEntry<"servicesEn"> | CollectionEntry<"servicesEl">,
  locale: Locale,
): ServiceData => ({
  slug: service.data.slug,
  order: service.data.order,
  title: service.data.title,
  summary: service.data.summary,
  href: `/${locale}/services/${service.data.slug}`,
  image: service.data.hero?.image,
  imageAlt: service.data.hero?.alt,
});

export const mapProjectSummary = (
  project: CollectionEntry<"projectsEn"> | CollectionEntry<"projectsEl">,
  locale: Locale,
): ProjectData => ({
  slug: project.data.slug,
  title: project.data.title,
  summary: project.data.summary,
  href: `/${locale}/projects/${project.data.slug}`,
  image: project.data.cover?.image,
  imageAlt: project.data.cover?.alt,
});

export const pickLocalized = <T>(value: T | { en?: T; el?: T }, locale: Locale): T => {
  if (value && typeof value === "object" && !Array.isArray(value) && ("en" in value || "el" in value)) {
    const localized = value as { en?: T; el?: T };
    return (localized[locale] ?? localized.en ?? localized.el) as T;
  }
  return value as T;
};

export const pickLocalizedArray = <T>(
  value: T[] | { en?: T[]; el?: T[] },
  locale: Locale,
): T[] => {
  if (value && typeof value === "object" && !Array.isArray(value) && ("en" in value || "el" in value)) {
    const localized = value as { en?: T[]; el?: T[] };
    return (localized[locale] ?? localized.en ?? localized.el ?? []) as T[];
  }
  return (value as T[]) ?? [];
};
