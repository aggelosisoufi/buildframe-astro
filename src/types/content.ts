import type { CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";

export type Locale = "en" | "el";

export type GlobalEntry = CollectionEntry<"global">;
export type HomeEntry = CollectionEntry<"home">;
export type AboutEntry = CollectionEntry<"about">;
export type ContactEntry = CollectionEntry<"contact">;
export type CalculatorEntry = CollectionEntry<"calculator">;
export type NavigationEntry = CollectionEntry<"navigation">;
export type FooterEntry = CollectionEntry<"footer">;
export type LegalEntry = CollectionEntry<"legal">;
export type ServiceEntry = CollectionEntry<"servicesEn"> | CollectionEntry<"servicesEl">;
export type ProjectEntry = CollectionEntry<"projectsEn"> | CollectionEntry<"projectsEl">;

export interface NavigationItem {
  key: string;
  label: string;
  href: string;
  showDropdown?: boolean;
}

export interface NavigationData {
  items: NavigationItem[];
  cta: { label: string; href: string };
}

export interface GlobalData {
  brand: {
    name: string;
    tagline: string;
    phone: string;
    email: string;
    logo?: ImageMetadata;
    logoAlt: string;
    areasServed: string[];
  };
  seo: {
    title: string;
    description: string;
    canonical?: string;
    openGraphImage?: ImageMetadata;
    robots?: { index?: boolean; follow?: boolean };
  };
  ui: {
    menuLabel: string;
    closeLabel: string;
    backLabel: string;
    homeLabel: string;
    servicesLabel: string;
    projectsLabel: string;
    aboutLabel: string;
    contactLabel: string;
    privacyLabel: string;
    calculatorLabel: string;
    viewServiceLabel: string;
    viewProjectLabel: string;
    requestQuoteLabel: string;
    calculatorCtaLabel: string;
    contactCtaLabel: string;
    highlightsLabel: string;
    galleryLabel: string;
    atAGlanceLabel: string;
    beforeLabel: string;
    afterLabel: string;
    form: {
      nameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      messageLabel: string;
      submitLabel: string;
    };
    social: {
      facebookLabel: string;
      facebookHref: string;
      instagramLabel: string;
      instagramHref: string;
      linkedinLabel: string;
      linkedinHref: string;
      youtubeLabel: string;
      youtubeHref: string;
    };
    mapEmbedUrl: string;
    projectInfoLabel: string;
    relatedProjectsLabel: string;
    showMoreLabel: string;
    showLessLabel: string;
    galleryControls: {
      close: string;
      previous: string;
      next: string;
      open: string;
    };
    serviceImportanceFallback: {
      title: string;
      intro: string;
    };
    servicesPage: {
      heroImage: ImageMetadata;
      heroImageAlt: string;
      featuresTagline: string;
      featuresTitle: string;
      featuresSubtitle: string;
      mainFeaturesTagline: string;
      mainFeaturesTitle: string;
      mainFeaturesFallback: string;
      mainBlockImage: ImageMetadata;
      mainBlockImageAlt: string;
      benefitsTagline: string;
      benefitsTitle: string;
      benefitsFallback: string;
      benefitsBlockImage: ImageMetadata;
      benefitsBlockImageAlt: string;
      benefits: Array<{
        title: string;
        description: string;
        icon: string;
      }>;
    };
    calculator: {
      stepLabel: string;
      next: string;
      back: string;
      submit: string;
      startOver: string;
      required: string;
      optional: string;
      resultTitle: string;
      resultHint: string;
      formTitle: string;
      name: string;
      email: string;
      phone: string;
      notes: string;
      notesPlaceholder: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      errorTitle: string;
      errorBody: string;
      steps: {
        propertyType: {
          title: string;
          description: string;
          options: {
            apartment: string;
            house: string;
            office: string;
            hotel: string;
          };
        };
        location: {
          title: string;
          description: string;
          options: {
            attica: string;
            cyclades: string;
            peloponnese: string;
            other: string;
          };
        };
        area: {
          title: string;
          description: string;
          label: string;
          unit: string;
        };
        scope: {
          title: string;
          description: string;
          options: {
            light: string;
            standard: string;
            full: string;
          };
        };
        bedrooms: {
          title: string;
          description: string;
          label: string;
        };
        bathrooms: {
          title: string;
          description: string;
          label: string;
        };
        kitchen: {
          title: string;
          description: string;
          options: {
            none: string;
            refresh: string;
            replace: string;
          };
        };
        flooring: {
          title: string;
          description: string;
          options: {
            keep: string;
            partial: string;
            full: string;
          };
        };
        mep: {
          title: string;
          description: string;
          options: {
            minor: string;
            partial: string;
            full: string;
          };
        };
        energy: {
          title: string;
          description: string;
          options: {
            none: string;
            some: string;
            full: string;
          };
        };
        contact: {
          title: string;
          description: string;
        };
      };
    };
    seoDefaults: {
      primaryKeyword: string;
      locale: string;
      twitterHandle: string;
    };
  };
}

export interface FooterData {
  tagline: string;
  note?: string;
  titles: {
    quickLinks: string;
    services: string;
    certifications: string;
  };
  creditPrefix: string;
  creditLabel: string;
  creditHref: string;
  badges: string[];
  navigation: NavigationItem[];
}

export interface HomeData {
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaHref: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaHref: string;
  servicesIntro: string;
  projectsIntro: string;
  workTitle: string;
  founder: {
    eyebrow: string;
    title: string;
    text: string;
    name: string;
    role: string;
    image: ImageMetadata;
    imageAlt: string;
  };
  stats: Array<{ value: string; label: string; description: string }>;
  aboutScroller: {
    speed: number;
    gap: number;
    width: number;
    images: ImageMetadata[];
    imageAlts: string[];
  };
}

export interface ServiceData {
  slug: string;
  order?: number;
  title: string;
  summary: string;
  href: string;
  image?: ImageMetadata;
  imageAlt?: string;
}

export interface ProjectData {
  slug: string;
  title: string;
  summary: string;
  href: string;
  image?: ImageMetadata;
  imageAlt?: string;
}

export interface SeoData {
  title: string;
  description: string;
  siteName?: string;
  canonical?: string;
  openGraphImage?: ImageMetadata | string;
  robots?: { index?: boolean; follow?: boolean };
}
