import { defineCollection, z, type SchemaContext } from "astro:content";
import { glob } from "astro/loaders";

const global = defineCollection({
  loader: glob({ base: "./src/content/global", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.object({
      brand: z.object({
        name: z.string(),
        tagline: z.string(),
        phone: z.string(),
        email: z.string(),
        logo: image().optional(),
        logoAlt: z.string(),
        areasServed: z.array(z.string()),
      }),
      seo: z.object({
        title: z.string(),
        description: z.string(),
        canonical: z.string().optional(),
        openGraphImage: image().optional(),
        robots: z
          .object({
            index: z.boolean().optional(),
            follow: z.boolean().optional(),
          })
          .optional(),
      }),
      ui: z.object({
        menuLabel: z.string(),
        closeLabel: z.string(),
        backLabel: z.string(),
        homeLabel: z.string(),
        servicesLabel: z.string(),
        projectsLabel: z.string(),
        aboutLabel: z.string(),
        contactLabel: z.string(),
        privacyLabel: z.string(),
        calculatorLabel: z.string(),
        viewServiceLabel: z.string(),
        viewProjectLabel: z.string(),
        requestQuoteLabel: z.string(),
        calculatorCtaLabel: z.string(),
        contactCtaLabel: z.string(),
        highlightsLabel: z.string(),
        galleryLabel: z.string(),
        atAGlanceLabel: z.string(),
        beforeLabel: z.string(),
        afterLabel: z.string(),
        form: z.object({
          nameLabel: z.string(),
          emailLabel: z.string(),
          phoneLabel: z.string(),
          messageLabel: z.string(),
          submitLabel: z.string(),
        }),
        social: z.object({
          facebookLabel: z.string(),
          facebookHref: z.string(),
          instagramLabel: z.string(),
          instagramHref: z.string(),
          linkedinLabel: z.string(),
          linkedinHref: z.string(),
          youtubeLabel: z.string(),
          youtubeHref: z.string(),
        }),
        mapEmbedUrl: z.string(),
        projectInfoLabel: z.string(),
        relatedProjectsLabel: z.string(),
        showMoreLabel: z.string(),
        showLessLabel: z.string(),
        galleryControls: z.object({
          close: z.string(),
          previous: z.string(),
          next: z.string(),
          open: z.string(),
        }),
        serviceImportanceFallback: z.object({
          title: z.string(),
          intro: z.string(),
        }),
        servicesPage: z.object({
          heroImage: image(),
          heroImageAlt: z.string(),
          featuresTagline: z.string(),
          featuresTitle: z.string(),
          featuresSubtitle: z.string(),
          mainFeaturesTagline: z.string(),
          mainFeaturesTitle: z.string(),
          mainFeaturesFallback: z.string(),
          mainBlockImage: image(),
          mainBlockImageAlt: z.string(),
          benefitsTagline: z.string(),
          benefitsTitle: z.string(),
          benefitsFallback: z.string(),
          benefitsBlockImage: image(),
          benefitsBlockImageAlt: z.string(),
          benefits: z.array(
            z.object({
              title: z.string(),
              description: z.string(),
              icon: z.string(),
            }),
          ),
        }),
        calculator: z.object({
          stepLabel: z.string(),
          next: z.string(),
          back: z.string(),
          submit: z.string(),
          startOver: z.string(),
          required: z.string(),
          optional: z.string(),
          resultTitle: z.string(),
          resultHint: z.string(),
          formTitle: z.string(),
          name: z.string(),
          email: z.string(),
          phone: z.string(),
          notes: z.string(),
          notesPlaceholder: z.string(),
          sending: z.string(),
          sentTitle: z.string(),
          sentBody: z.string(),
          errorTitle: z.string(),
          errorBody: z.string(),
          steps: z.object({
            propertyType: z.object({
              title: z.string(),
              description: z.string(),
              options: z.object({
                apartment: z.string(),
                house: z.string(),
                office: z.string(),
                hotel: z.string(),
              }),
            }),
            location: z.object({
              title: z.string(),
              description: z.string(),
              options: z.object({
                attica: z.string(),
                cyclades: z.string(),
                peloponnese: z.string(),
                other: z.string(),
              }),
            }),
            area: z.object({
              title: z.string(),
              description: z.string(),
              label: z.string(),
              unit: z.string(),
            }),
            scope: z.object({
              title: z.string(),
              description: z.string(),
              options: z.object({
                light: z.string(),
                standard: z.string(),
                full: z.string(),
              }),
            }),
            bedrooms: z.object({
              title: z.string(),
              description: z.string(),
              label: z.string(),
            }),
            bathrooms: z.object({
              title: z.string(),
              description: z.string(),
              label: z.string(),
            }),
            kitchen: z.object({
              title: z.string(),
              description: z.string(),
              options: z.object({
                none: z.string(),
                refresh: z.string(),
                replace: z.string(),
              }),
            }),
            flooring: z.object({
              title: z.string(),
              description: z.string(),
              options: z.object({
                keep: z.string(),
                partial: z.string(),
                full: z.string(),
              }),
            }),
            mep: z.object({
              title: z.string(),
              description: z.string(),
              options: z.object({
                minor: z.string(),
                partial: z.string(),
                full: z.string(),
              }),
            }),
            energy: z.object({
              title: z.string(),
              description: z.string(),
              options: z.object({
                none: z.string(),
                some: z.string(),
                full: z.string(),
              }),
            }),
            contact: z.object({
              title: z.string(),
              description: z.string(),
            }),
          }),
        }),
        seoDefaults: z.object({
          primaryKeyword: z.string(),
          locale: z.string(),
          twitterHandle: z.string().optional().default(""),
        }),
      }),
    }),
});

const home = defineCollection({
  loader: glob({ base: "./src/content/home", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.object({
      heroEyebrow: z.string(),
      heroTitle: z.string(),
      heroText: z.string(),
      heroPrimaryCtaLabel: z.string(),
      heroPrimaryCtaHref: z.string(),
      heroSecondaryCtaLabel: z.string(),
      heroSecondaryCtaHref: z.string(),
      servicesIntro: z.string(),
      projectsIntro: z.string(),
      workTitle: z.string(),
      founder: z.object({
        eyebrow: z.string(),
        title: z.string(),
        text: z.string(),
        name: z.string(),
        role: z.string(),
        image: image(),
        imageAlt: z.string(),
      }),
      stats: z.array(
        z.object({
          value: z.string(),
          label: z.string(),
          description: z.string(),
        }),
      ),
      aboutScroller: z.object({
        speed: z.number(),
        gap: z.number(),
        width: z.number(),
        images: z.array(image()),
        imageAlts: z.array(z.string()),
      }),
    }),
});

const about = defineCollection({
  loader: glob({ base: "./src/content/about", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      intro: z.string(),
      body: z.string(),
      values: z.array(z.string()),
      heroImage: image(),
      heroImageAlt: z.string(),
      heroTitle: z.string(),
      heroParagraphs: z.array(z.string()),
      swipeImage: image(),
      swipeImageAlt: z.string(),
      mottoEyebrow: z.string(),
      mottoTitle: z.string(),
      mottoText: z.string(),
      statsTitle: z.string(),
      stats: z.array(
        z.object({
          title: z.string(),
          text: z.string(),
          icon: z.string().optional(),
        }),
      ),
      founderEyebrow: z.string(),
      founderTitle: z.string(),
      founderText: z.string(),
      founderName: z.string(),
      founderRole: z.string(),
      founderImage: image(),
      founderImageAlt: z.string(),
      actionImage: image(),
      actionImageAlt: z.string(),
      actionEyebrow: z.string(),
      actionTitle: z.string(),
      actionPoints: z.array(
        z.object({
          title: z.string(),
          text: z.string(),
          icon: z.string(),
        }),
      ),
    }),
});

const contact = defineCollection({
  loader: glob({ base: "./src/content/contact", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      intro: z.string(),
      formTitle: z.string(),
      heroMedia: z.object({
        image: image(),
        alt: z.string().optional(),
      }),
      panelImage: z.object({
        image: image(),
        alt: z.string().optional(),
      }),
      mapTitle: z.string(),
    }),
});

const calculator = defineCollection({
  loader: glob({ base: "./src/content/calculator", pattern: "*.yaml" }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
  }),
});

const navigation = defineCollection({
  loader: glob({ base: "./src/content/navigation", pattern: "*.yaml" }),
  schema: z.object({
    items: z.array(
      z.object({
        key: z.string(),
        label: z.string(),
        href: z.string(),
        showDropdown: z.boolean().optional(),
      }),
    ),
    cta: z.object({
      label: z.string(),
      href: z.string(),
    }),
  }),
});

const footer = defineCollection({
  loader: glob({ base: "./src/content/footer", pattern: "*.yaml" }),
  schema: z.object({
    tagline: z.string(),
    note: z.string().optional(),
    titles: z.object({
      quickLinks: z.string(),
      services: z.string(),
      certifications: z.string(),
    }),
    creditPrefix: z.string(),
    creditLabel: z.string(),
    creditHref: z.string(),
    badges: z.array(z.string()),
    navigation: z.array(
      z.object({
        key: z.string(),
        label: z.string(),
        href: z.string(),
      }),
    ),
  }),
});

const serviceSectionTone = z.enum(["surface", "cream", "sand"]);
const serviceActionVariant = z.enum(["solid", "outline", "text"]);
const serviceStatus = z.enum(["draft", "published"]);
const projectStatus = z.enum(["draft", "published"]);

const createServiceSchema = () =>
  ({ image }: SchemaContext) =>
    z.object({
      slug: z.string(),
      order: z.number().optional(),
      status: serviceStatus,
      updatedAt: z.string().min(1),
      pubDate: z.string().optional(),
      title: z.string().min(1),
      summary: z.string().min(1),
      body: z.string().min(1),
      bullets: z.array(z.string()),
      sections: z
        .array(
          z.object({
            eyebrow: z.string().optional(),
            title: z.string(),
            paragraphs: z.array(z.string()),
            tone: serviceSectionTone.optional(),
            images: z
              .array(
                z.object({
                  image: image(),
                  alt: z.string(),
                  caption: z.string().optional(),
                  captionBgColor: z.string().optional(),
                  captionTextColor: z.string().optional(),
                }),
              )
              .optional(),
            actions: z
              .array(
                z.object({
                  label: z.string(),
                  href: z.string(),
                  variant: serviceActionVariant.optional(),
                  external: z.boolean().optional(),
                }),
              )
              .optional(),
          }),
        )
        .optional(),
      importance: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
          points: z.array(z.string()).optional(),
          icon: z.string().optional(),
        })
        .optional(),
      hero: z
        .object({
          image: image().optional(),
          alt: z.string().optional(),
        })
        .optional(),
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .optional(),
      cta: z
        .object({
          label: z.string().optional(),
          href: z.string().optional(),
        })
        .optional(),
    });

const normalizeOptionalBeforeAfter = (value: unknown) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return value;
  }

  const beforeAfter = value as Record<string, unknown>;

  if ("discriminant" in beforeAfter) {
    return beforeAfter.discriminant === true ? beforeAfter.value : undefined;
  }

  const hasAnyValue = [
    beforeAfter.before,
    beforeAfter.after,
    beforeAfter.beforeAlt,
    beforeAfter.afterAlt,
  ].some((entry) => entry !== undefined && entry !== null && entry !== "");

  return hasAnyValue ? value : undefined;
};

const createProjectSchema = () =>
  ({ image }: SchemaContext) =>
    z.object({
      slug: z.string(),
      status: projectStatus,
      updatedAt: z.string().min(1),
      pubDate: z.string().optional(),
      featured: z.boolean().optional(),
      title: z.string().min(1),
      summary: z.string().min(1),
      description: z.array(z.string()),
      location: z.string().optional(),
      year: z.string().optional(),
      category: z.string().optional(),
      workType: z.string().optional(),
      highlights: z.array(z.string()).optional(),
      cover: z
        .object({
          image: image().optional(),
          alt: z.string().optional(),
        })
        .optional(),
      slider: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
          }),
        )
        .optional(),
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string().optional(),
            isBefore: z.boolean().optional(),
            isAfter: z.boolean().optional(),
          }),
        )
        .optional(),
      beforeAfter: z.preprocess(
        normalizeOptionalBeforeAfter,
        z
          .object({
            before: image(),
            after: image(),
            beforeAlt: z.string(),
            afterAlt: z.string(),
          })
          .optional(),
      ),
      infoBlocks: z
        .array(
          z.object({
            title: z.string(),
            items: z.array(
              z.object({
                icon: z.string().optional(),
                text: z.string(),
              }),
            ),
          }),
        )
        .optional(),
    });

const servicesEn = defineCollection({
  loader: glob({ base: "./src/content/services/en", pattern: "*.yaml" }),
  schema: createServiceSchema(),
});

const servicesEl = defineCollection({
  loader: glob({ base: "./src/content/services/el", pattern: "*.yaml" }),
  schema: createServiceSchema(),
});

const projectsEn = defineCollection({
  loader: glob({ base: "./src/content/projects/en", pattern: "*.yaml" }),
  schema: createProjectSchema(),
});

const projectsEl = defineCollection({
  loader: glob({ base: "./src/content/projects/el", pattern: "*.yaml" }),
  schema: createProjectSchema(),
});

const legal = defineCollection({
  loader: glob({ base: "./src/content/legal", pattern: "*.yaml" }),
  schema: z.object({
    privacy: z.object({
      title: z.string(),
      updated: z.string(),
      intro: z.string(),
      sections: z.array(
        z.object({
          title: z.string(),
          paragraphs: z.array(z.string()),
          list: z.array(z.string()).optional(),
        }),
      ),
    }),
  }),
});

export const collections = {
  global,
  home,
  about,
  contact,
  calculator,
  navigation,
  footer,
  servicesEn,
  servicesEl,
  projectsEn,
  projectsEl,
  legal,
};
