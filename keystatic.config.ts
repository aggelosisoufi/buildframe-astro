import { config, collection, fields, singleton } from "@keystatic/core";

const IMAGE_HINT = "Use .jpg files only (not .jpeg). If this field exists in both EN and EL, update both locales.";

const imageField = (label: string, required = false) =>
  fields.image({
    label,
    description: IMAGE_HINT,
    directory: "src/assets/images",
    publicPath: "@assets/images/",
    validation: { isRequired: required },
  });

const imageFieldAt = (label: string, directory: string, publicPath: string, required = false) =>
  fields.image({
    label,
    description: IMAGE_HINT,
    directory,
    publicPath,
    validation: { isRequired: required },
  });

const serviceImageField = (label: string, required = false) =>
  fields.image({
    label,
    description: IMAGE_HINT,
    directory: "src/assets/images/services",
    publicPath: "@assets/images/services/",
    validation: { isRequired: required },
  });

const mdiIconOptions = [
  { label: "Account supervisor", value: "mdi:account-supervisor-circle-outline" },
  { label: "Air conditioner", value: "mdi:air-conditioner" },
  { label: "Calendar", value: "mdi:calendar-outline" },
  { label: "Check circle", value: "mdi:check-circle-outline" },
  { label: "Clock", value: "mdi:clock-outline" },
  { label: "Currency EUR", value: "mdi:currency-eur" },
  { label: "Document", value: "mdi:file-document-outline" },
  { label: "Flag", value: "mdi:flag-outline" },
  { label: "Flash", value: "mdi:flash-outline" },
  { label: "Leaf", value: "mdi:leaf" },
  { label: "Map", value: "mdi:map-outline" },
  { label: "Plus", value: "mdi:plus" },
  { label: "Ruler square", value: "mdi:ruler-square" },
  { label: "Shield check", value: "mdi:shield-check" },
  { label: "Shield check outline", value: "mdi:shield-check-outline" },
  { label: "Target", value: "mdi:target" },
  { label: "Warehouse", value: "mdi:warehouse" },
  { label: "Water", value: "mdi:water-outline" },
] as const;

const mdiIconOptionsWithNone = [{ label: "None", value: "" }, ...mdiIconOptions] as const;

const socialSchema = {
  facebookLabel: fields.text({ label: "Facebook label" }),
  facebookHref: fields.text({ label: "Facebook URL" }),
  instagramLabel: fields.text({ label: "Instagram label" }),
  instagramHref: fields.text({ label: "Instagram URL" }),
  linkedinLabel: fields.text({ label: "LinkedIn label" }),
  linkedinHref: fields.text({ label: "LinkedIn URL" }),
  youtubeLabel: fields.text({ label: "YouTube label" }),
  youtubeHref: fields.text({ label: "YouTube URL" }),
};

const calculatorTextSchema = {
  stepLabel: fields.text({ label: "Step label" }),
  next: fields.text({ label: "Next" }),
  back: fields.text({ label: "Back" }),
  submit: fields.text({ label: "Submit" }),
  startOver: fields.text({ label: "Start over" }),
  required: fields.text({ label: "Required" }),
  optional: fields.text({ label: "Optional" }),
  resultTitle: fields.text({ label: "Result title" }),
  resultHint: fields.text({ label: "Result hint", multiline: true }),
  formTitle: fields.text({ label: "Form title" }),
  name: fields.text({ label: "Name label" }),
  email: fields.text({ label: "Email label" }),
  phone: fields.text({ label: "Phone label" }),
  notes: fields.text({ label: "Notes label" }),
  notesPlaceholder: fields.text({ label: "Notes placeholder", multiline: true }),
  sending: fields.text({ label: "Sending label" }),
  sentTitle: fields.text({ label: "Success title" }),
  sentBody: fields.text({ label: "Success message", multiline: true }),
  errorTitle: fields.text({ label: "Error title" }),
  errorBody: fields.text({ label: "Error message", multiline: true }),
  steps: fields.object(
    {
      propertyType: fields.object(
        {
          title: fields.text({ label: "Property type title" }),
          description: fields.text({ label: "Property type description", multiline: true }),
          options: fields.object(
            {
              apartment: fields.text({ label: "Apartment option" }),
              house: fields.text({ label: "House option" }),
              office: fields.text({ label: "Office option" }),
              hotel: fields.text({ label: "Hotel option" }),
            },
            { label: "Property type options" },
          ),
        },
        { label: "Property type step" },
      ),
      location: fields.object(
        {
          title: fields.text({ label: "Location title" }),
          description: fields.text({ label: "Location description", multiline: true }),
          options: fields.object(
            {
              attica: fields.text({ label: "Attica option" }),
              cyclades: fields.text({ label: "Cyclades option" }),
              peloponnese: fields.text({ label: "Peloponnese option" }),
              other: fields.text({ label: "Other option" }),
            },
            { label: "Location options" },
          ),
        },
        { label: "Location step" },
      ),
      area: fields.object(
        {
          title: fields.text({ label: "Area title" }),
          description: fields.text({ label: "Area description", multiline: true }),
          label: fields.text({ label: "Area label" }),
          unit: fields.text({ label: "Area unit" }),
        },
        { label: "Area step" },
      ),
      scope: fields.object(
        {
          title: fields.text({ label: "Scope title" }),
          description: fields.text({ label: "Scope description", multiline: true }),
          options: fields.object(
            {
              light: fields.text({ label: "Light option" }),
              standard: fields.text({ label: "Standard option" }),
              full: fields.text({ label: "Full option" }),
            },
            { label: "Scope options" },
          ),
        },
        { label: "Scope step" },
      ),
      bedrooms: fields.object(
        {
          title: fields.text({ label: "Bedrooms title" }),
          description: fields.text({ label: "Bedrooms description", multiline: true }),
          label: fields.text({ label: "Bedrooms label" }),
        },
        { label: "Bedrooms step" },
      ),
      bathrooms: fields.object(
        {
          title: fields.text({ label: "Bathrooms title" }),
          description: fields.text({ label: "Bathrooms description", multiline: true }),
          label: fields.text({ label: "Bathrooms label" }),
        },
        { label: "Bathrooms step" },
      ),
      kitchen: fields.object(
        {
          title: fields.text({ label: "Kitchen title" }),
          description: fields.text({ label: "Kitchen description", multiline: true }),
          options: fields.object(
            {
              none: fields.text({ label: "None option" }),
              refresh: fields.text({ label: "Refresh option" }),
              replace: fields.text({ label: "Replace option" }),
            },
            { label: "Kitchen options" },
          ),
        },
        { label: "Kitchen step" },
      ),
      flooring: fields.object(
        {
          title: fields.text({ label: "Flooring title" }),
          description: fields.text({ label: "Flooring description", multiline: true }),
          options: fields.object(
            {
              keep: fields.text({ label: "Keep option" }),
              partial: fields.text({ label: "Partial option" }),
              full: fields.text({ label: "Full option" }),
            },
            { label: "Flooring options" },
          ),
        },
        { label: "Flooring step" },
      ),
      mep: fields.object(
        {
          title: fields.text({ label: "MEP title" }),
          description: fields.text({ label: "MEP description", multiline: true }),
          options: fields.object(
            {
              minor: fields.text({ label: "Minor option" }),
              partial: fields.text({ label: "Partial option" }),
              full: fields.text({ label: "Full option" }),
            },
            { label: "MEP options" },
          ),
        },
        { label: "MEP step" },
      ),
      energy: fields.object(
        {
          title: fields.text({ label: "Energy title" }),
          description: fields.text({ label: "Energy description", multiline: true }),
          options: fields.object(
            {
              none: fields.text({ label: "None option" }),
              some: fields.text({ label: "Some option" }),
              full: fields.text({ label: "Full option" }),
            },
            { label: "Energy options" },
          ),
        },
        { label: "Energy step" },
      ),
      contact: fields.object(
        {
          title: fields.text({ label: "Contact title" }),
          description: fields.text({ label: "Contact description", multiline: true }),
        },
        { label: "Contact step" },
      ),
    },
    { label: "Calculator steps" },
  ),
};

const globalSchema = {
  brand: fields.object(
    {
      name: fields.text({ label: "Brand name" }),
      tagline: fields.text({ label: "Tagline" }),
      phone: fields.text({ label: "Phone" }),
      email: fields.text({ label: "Email" }),
      logo: imageFieldAt("Logo", "src/assets/images/site", "@assets/images/site/"),
      logoAlt: fields.text({ label: "Logo alt" }),
      areasServed: fields.array(fields.text({ label: "Area" }), {
        label: "Areas served",
        itemLabel: ({ value }) => value || "Area",
      }),
    },
    { label: "Brand" },
  ),
  seo: fields.object(
    {
      title: fields.text({ label: "Default title" }),
      description: fields.text({ label: "Default description", multiline: true }),
      canonical: fields.text({ label: "Canonical URL", validation: { isRequired: false } }),
      openGraphImage: imageFieldAt(
        "OpenGraph image",
        "src/assets/images/site",
        "@assets/images/site/",
      ),
      robots: fields.object(
        {
          index: fields.checkbox({ label: "Index", defaultValue: true }),
          follow: fields.checkbox({ label: "Follow", defaultValue: true }),
        },
        { label: "Robots" },
      ),
    },
    { label: "SEO" },
  ),
  ui: fields.object(
    {
      menuLabel: fields.text({ label: "Menu label" }),
      closeLabel: fields.text({ label: "Close label" }),
      backLabel: fields.text({ label: "Back label" }),
      homeLabel: fields.text({ label: "Home label" }),
      servicesLabel: fields.text({ label: "Services label" }),
      projectsLabel: fields.text({ label: "Projects label" }),
      aboutLabel: fields.text({ label: "About label" }),
      contactLabel: fields.text({ label: "Contact label" }),
      privacyLabel: fields.text({ label: "Privacy label" }),
      calculatorLabel: fields.text({ label: "Calculator label" }),
      viewServiceLabel: fields.text({ label: "View service label" }),
      viewProjectLabel: fields.text({ label: "View project label" }),
      requestQuoteLabel: fields.text({ label: "Request quote label" }),
      calculatorCtaLabel: fields.text({ label: "Calculator CTA label" }),
      contactCtaLabel: fields.text({ label: "Contact CTA label" }),
      highlightsLabel: fields.text({ label: "Highlights label" }),
      galleryLabel: fields.text({ label: "Gallery label" }),
      atAGlanceLabel: fields.text({ label: "At-a-glance label" }),
      beforeLabel: fields.text({ label: "Before label" }),
      afterLabel: fields.text({ label: "After label" }),
      form: fields.object(
        {
          nameLabel: fields.text({ label: "Name" }),
          emailLabel: fields.text({ label: "Email" }),
          phoneLabel: fields.text({ label: "Phone" }),
          messageLabel: fields.text({ label: "Message" }),
          submitLabel: fields.text({ label: "Submit" }),
        },
        { label: "Form labels" },
      ),
      social: fields.object(socialSchema, { label: "Social labels" }),
      mapEmbedUrl: fields.text({ label: "Map embed URL" }),
      projectInfoLabel: fields.text({ label: "Project info label" }),
      relatedProjectsLabel: fields.text({ label: "Related projects label" }),
      showMoreLabel: fields.text({ label: "Show more label" }),
      showLessLabel: fields.text({ label: "Show less label" }),
      galleryControls: fields.object(
        {
          close: fields.text({ label: "Gallery close" }),
          previous: fields.text({ label: "Gallery previous" }),
          next: fields.text({ label: "Gallery next" }),
          open: fields.text({ label: "Gallery open" }),
        },
        { label: "Gallery controls" },
      ),
      serviceImportanceFallback: fields.object(
        {
          title: fields.text({ label: "Importance title fallback" }),
          intro: fields.text({ label: "Importance intro fallback", multiline: true }),
        },
        { label: "Service importance fallback" },
      ),
      servicesPage: fields.object(
        {
          heroImage: imageFieldAt(
            "Services hero image",
            "src/assets/images/site",
            "@assets/images/site/",
            true,
          ),
          heroImageAlt: fields.text({ label: "Services hero image alt" }),
          featuresTagline: fields.text({ label: "Features tagline" }),
          featuresTitle: fields.text({ label: "Features title" }),
          featuresSubtitle: fields.text({ label: "Features subtitle", multiline: true }),
          mainFeaturesTagline: fields.text({ label: "Main features tagline" }),
          mainFeaturesTitle: fields.text({ label: "Main features title" }),
          mainFeaturesFallback: fields.text({ label: "Main features fallback", multiline: true }),
          mainBlockImage: imageFieldAt(
            "Main block image",
            "src/assets/images/about",
            "@assets/images/about/",
            true,
          ),
          mainBlockImageAlt: fields.text({ label: "Main block image alt" }),
          benefitsTagline: fields.text({ label: "Benefits tagline" }),
          benefitsTitle: fields.text({ label: "Benefits title" }),
          benefitsFallback: fields.text({ label: "Benefits fallback", multiline: true }),
          benefitsBlockImage: imageFieldAt(
            "Benefits block image",
            "src/assets/images/about",
            "@assets/images/about/",
            true,
          ),
          benefitsBlockImageAlt: fields.text({ label: "Benefits block image alt" }),
          benefits: fields.array(
            fields.object(
              {
                title: fields.text({ label: "Benefit title" }),
                description: fields.text({ label: "Benefit description", multiline: true }),
                icon: fields.select({
                  label: "Icon",
                  options: mdiIconOptions,
                  defaultValue: "mdi:check-circle-outline",
                }),
              },
              { label: "Benefit" },
            ),
            {
              label: "Benefits",
              itemLabel: ({ fields }) => fields.title.value || "Benefit",
            },
          ),
        },
        { label: "Services page copy" },
      ),
      calculator: fields.object(calculatorTextSchema, { label: "Calculator copy" }),
      seoDefaults: fields.object(
        {
          primaryKeyword: fields.text({ label: "Primary keyword" }),
          locale: fields.text({ label: "OG locale" }),
          twitterHandle: fields.text({ label: "Twitter handle", validation: { isRequired: false } }),
        },
        { label: "SEO defaults" },
      ),
    },
    { label: "UI" },
  ),
};

const homeSchema = {
  heroEyebrow: fields.text({ label: "Hero eyebrow" }),
  heroTitle: fields.text({ label: "Hero title" }),
  heroText: fields.text({ label: "Hero text", multiline: true }),
  heroPrimaryCtaLabel: fields.text({ label: "Primary CTA label" }),
  heroPrimaryCtaHref: fields.text({ label: "Primary CTA href" }),
  heroSecondaryCtaLabel: fields.text({ label: "Secondary CTA label" }),
  heroSecondaryCtaHref: fields.text({ label: "Secondary CTA href" }),
  servicesIntro: fields.text({ label: "Services intro", multiline: true }),
  projectsIntro: fields.text({ label: "Projects intro", multiline: true }),
  workTitle: fields.text({ label: "Work section title" }),
  founder: fields.object(
    {
      eyebrow: fields.text({ label: "Eyebrow" }),
      title: fields.text({ label: "Title" }),
      text: fields.text({ label: "Text", multiline: true }),
      name: fields.text({ label: "Name" }),
      role: fields.text({ label: "Role" }),
      image: imageField("Founder image", true),
      imageAlt: fields.text({ label: "Founder image alt" }),
    },
    { label: "Founder" },
  ),
  stats: fields.array(
    fields.object(
      {
        value: fields.text({ label: "Value" }),
        label: fields.text({ label: "Label" }),
        description: fields.text({ label: "Description", multiline: true }),
      },
      { label: "Stat" },
    ),
    {
      label: "Stats",
      itemLabel: ({ fields }) => fields.label.value || "Stat",
    },
  ),
  aboutScroller: fields.object(
    {
      speed: fields.number({ label: "Speed" }),
      gap: fields.number({ label: "Gap" }),
      width: fields.number({ label: "Width" }),
      images: fields.array(imageField("Image", true), {
        label: "Scroller images",
        itemLabel: () => "Image",
      }),
      imageAlts: fields.array(fields.text({ label: "Alt" }), {
        label: "Scroller image alts",
        itemLabel: ({ value }) => value || "Alt",
      }),
    },
    { label: "About scroller" },
  ),
};

const aboutSchema = {
  title: fields.text({ label: "Title" }),
  intro: fields.text({ label: "Intro", multiline: true }),
  body: fields.text({ label: "Body", multiline: true }),
  values: fields.array(fields.text({ label: "Value" }), {
    label: "Values",
    itemLabel: ({ value }) => value || "Value",
  }),
  heroImage: imageFieldAt("Hero image", "src/assets/images/about", "@assets/images/about/", true),
  heroImageAlt: fields.text({ label: "Hero image alt" }),
  heroTitle: fields.text({ label: "Hero title" }),
  heroParagraphs: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
    label: "Hero paragraphs",
    itemLabel: ({ value }) => value || "Paragraph",
  }),
  swipeImage: imageFieldAt(
    "Swipe image",
    "src/assets/images/about/ui/servicesPage",
    "@assets/images/about/ui/servicesPage/",
    true,
  ),
  swipeImageAlt: fields.text({ label: "Swipe image alt" }),
  mottoEyebrow: fields.text({ label: "Motto eyebrow" }),
  mottoTitle: fields.text({ label: "Motto title" }),
  mottoText: fields.text({ label: "Motto text", multiline: true }),
  statsTitle: fields.text({ label: "Stats title" }),
  stats: fields.array(
    fields.object(
      {
        title: fields.text({ label: "Title" }),
        text: fields.text({ label: "Text", multiline: true }),
        icon: fields.select({
          label: "Icon",
          options: mdiIconOptionsWithNone,
          defaultValue: "",
        }),
      },
      { label: "Stat" },
    ),
    {
      label: "Stats",
      itemLabel: ({ fields }) => fields.title.value || "Stat",
    },
  ),
  founderEyebrow: fields.text({ label: "Founder eyebrow" }),
  founderTitle: fields.text({ label: "Founder title" }),
  founderText: fields.text({ label: "Founder text", multiline: true }),
  founderName: fields.text({ label: "Founder name" }),
  founderRole: fields.text({ label: "Founder role" }),
  founderImage: imageFieldAt(
    "Founder image",
    "src/assets/images/about",
    "@assets/images/about/",
    true,
  ),
  founderImageAlt: fields.text({ label: "Founder image alt" }),
  actionImage: imageFieldAt(
    "Action image",
    "src/assets/images/about/ui/servicesPage",
    "@assets/images/about/ui/servicesPage/",
    true,
  ),
  actionImageAlt: fields.text({ label: "Action image alt" }),
  actionEyebrow: fields.text({ label: "Action eyebrow" }),
  actionTitle: fields.text({ label: "Action title" }),
  actionPoints: fields.array(
    fields.object(
      {
        title: fields.text({ label: "Title" }),
        text: fields.text({ label: "Text", multiline: true }),
        icon: fields.select({
          label: "Icon",
          options: mdiIconOptions,
          defaultValue: "mdi:check-circle-outline",
        }),
      },
      { label: "Action point" },
    ),
    {
      label: "Action points",
      itemLabel: ({ fields }) => fields.title.value || "Action point",
    },
  ),
};

const contactSchema = {
  title: fields.text({ label: "Title" }),
  intro: fields.text({ label: "Intro", multiline: true }),
  formTitle: fields.text({ label: "Form title" }),
  heroMedia: fields.object(
    {
      image: imageFieldAt(
        "Page hero media",
        "src/assets/images/contact",
        "@assets/images/contact/",
        true,
      ),
      alt: fields.text({ label: "Page hero media alt", validation: { isRequired: false } }),
    },
    { label: "Page hero media" },
  ),
  panelImage: fields.object(
    {
      image: imageFieldAt(
        "Contact panel image",
        "src/assets/images/contact",
        "@assets/images/contact/",
        true,
      ),
      alt: fields.text({ label: "Contact panel image alt", validation: { isRequired: false } }),
    },
    { label: "Contact panel image" },
  ),
  mapTitle: fields.text({ label: "Map title" }),
};

const calculatorSchema = {
  title: fields.text({ label: "Title" }),
  intro: fields.text({ label: "Intro", multiline: true }),
};

const navigationSchema = {
  items: fields.array(
    fields.object(
      {
        key: fields.text({ label: "Key" }),
        label: fields.text({ label: "Label" }),
        href: fields.text({ label: "Href" }),
        showDropdown: fields.checkbox({ label: "Show dropdown", defaultValue: false }),
      },
      { label: "Navigation item" },
    ),
    {
      label: "Navigation items",
      itemLabel: ({ fields }) => fields.label.value || "Item",
    },
  ),
  cta: fields.object(
    {
      label: fields.text({ label: "CTA label" }),
      href: fields.text({ label: "CTA href" }),
    },
    { label: "CTA" },
  ),
};

const footerSchema = {
  tagline: fields.text({ label: "Tagline" }),
  note: fields.text({ label: "Note", multiline: true, validation: { isRequired: false } }),
  titles: fields.object(
    {
      quickLinks: fields.text({ label: "Quick links title" }),
      services: fields.text({ label: "Services title" }),
      certifications: fields.text({ label: "Certifications title" }),
    },
    { label: "Titles" },
  ),
  creditPrefix: fields.text({ label: "Credit prefix" }),
  creditLabel: fields.text({ label: "Credit label" }),
  creditHref: fields.text({ label: "Credit URL" }),
  badges: fields.array(fields.text({ label: "Badge" }), {
    label: "Badges",
    itemLabel: ({ value }) => value || "Badge",
  }),
  navigation: fields.array(
    fields.object(
      {
        key: fields.text({ label: "Key" }),
        label: fields.text({ label: "Label" }),
        href: fields.text({ label: "Href" }),
      },
      { label: "Link" },
    ),
    {
      label: "Navigation",
      itemLabel: ({ fields }) => fields.label.value || "Link",
    },
  ),
};

const serviceSchema = {
  slug: fields.slug({ name: { label: "Slug" } }),
  order: fields.number({ label: "Order", validation: { isRequired: false } }),
  status: fields.select({
    label: "Status",
    options: [
      { label: "Published", value: "published" },
      { label: "Draft", value: "draft" },
    ],
    defaultValue: "published",
  }),
  updatedAt: fields.text({ label: "Updated date (YYYY-MM-DD)" }),
  pubDate: fields.text({ label: "Publish date (YYYY-MM-DD)", validation: { isRequired: false } }),
  title: fields.text({ label: "Title" }),
  summary: fields.text({ label: "Summary", multiline: true }),
  body: fields.text({ label: "Body", multiline: true }),
  bullets: fields.array(fields.text({ label: "Bullet" }), {
    label: "Bullets",
    itemLabel: ({ value }) => value || "Bullet",
  }),
  sections: fields.array(
    fields.object(
      {
        eyebrow: fields.text({ label: "Eyebrow", validation: { isRequired: false } }),
        title: fields.text({ label: "Title" }),
        paragraphs: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
          label: "Paragraphs",
          itemLabel: ({ value }) => value || "Paragraph",
        }),
        tone: fields.select({
          label: "Tone",
          options: [
            { label: "Surface", value: "surface" },
            { label: "Cream", value: "cream" },
            { label: "Sand", value: "sand" },
          ],
          defaultValue: "surface",
        }),
        images: fields.array(
          fields.object(
            {
              image: serviceImageField("Image", true),
              alt: fields.text({ label: "Alt" }),
              caption: fields.text({ label: "Caption", multiline: true, validation: { isRequired: false } }),
              captionBgColor: fields.text({
                label: "Caption bg color",
                validation: { isRequired: false },
              }),
              captionTextColor: fields.text({
                label: "Caption text color",
                validation: { isRequired: false },
              }),
            },
            { label: "Section image" },
          ),
          {
            label: "Images",
            itemLabel: ({ fields }) => fields.alt.value || "Image",
          },
        ),
        actions: fields.array(
          fields.object(
            {
              label: fields.text({ label: "Label" }),
              href: fields.text({ label: "Href" }),
              variant: fields.select({
                label: "Variant",
                options: [
                  { label: "Solid", value: "solid" },
                  { label: "Outline", value: "outline" },
                  { label: "Text", value: "text" },
                ],
                defaultValue: "solid",
              }),
              external: fields.checkbox({ label: "External", defaultValue: false }),
            },
            { label: "Action" },
          ),
          {
            label: "Actions",
            itemLabel: ({ fields }) => fields.label.value || "Action",
          },
        ),
      },
      { label: "Section" },
    ),
    {
      label: "Sections",
      itemLabel: ({ fields }) => fields.title.value || "Section",
    },
  ),
  importance: fields.object(
    {
      title: fields.text({ label: "Title", validation: { isRequired: false } }),
      intro: fields.text({ label: "Intro", multiline: true, validation: { isRequired: false } }),
      points: fields.array(fields.text({ label: "Point" }), {
        label: "Points",
        itemLabel: ({ value }) => value || "Point",
      }),
      icon: fields.select({
        label: "Icon",
        options: mdiIconOptionsWithNone,
        defaultValue: "",
      }),
    },
    { label: "Importance" },
  ),
  hero: fields.object(
    {
      image: serviceImageField("Hero image"),
      alt: fields.text({ label: "Hero alt", validation: { isRequired: false } }),
    },
    { label: "Hero" },
  ),
  gallery: fields.array(
    fields.object(
      {
        image: serviceImageField("Image", true),
        alt: fields.text({ label: "Alt" }),
        caption: fields.text({ label: "Caption", multiline: true, validation: { isRequired: false } }),
      },
      { label: "Gallery item" },
    ),
    {
      label: "Gallery",
      itemLabel: ({ fields }) => fields.alt.value || "Gallery item",
    },
  ),
  cta: fields.object(
    {
      label: fields.text({ label: "Label" }),
      href: fields.text({ label: "Href", validation: { isRequired: false } }),
    },
    { label: "CTA" },
  ),
};

const projectSchema = {
  slug: fields.slug({ name: { label: "Slug" } }),
  status: fields.select({
    label: "Status",
    options: [
      { label: "Published", value: "published" },
      { label: "Draft", value: "draft" },
    ],
    defaultValue: "published",
  }),
  updatedAt: fields.text({ label: "Updated date (YYYY-MM-DD)" }),
  pubDate: fields.text({ label: "Publish date (YYYY-MM-DD)", validation: { isRequired: false } }),
  featured: fields.checkbox({ label: "Featured", defaultValue: false }),
  title: fields.text({ label: "Title" }),
  summary: fields.text({ label: "Summary", multiline: true }),
  description: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
    label: "Description",
    itemLabel: ({ value }) => value || "Paragraph",
  }),
  location: fields.text({ label: "Location", validation: { isRequired: false } }),
  year: fields.text({ label: "Year", validation: { isRequired: false } }),
  category: fields.text({ label: "Category", validation: { isRequired: false } }),
  workType: fields.text({ label: "Work type", validation: { isRequired: false } }),
  highlights: fields.array(fields.text({ label: "Highlight" }), {
    label: "Highlights",
    itemLabel: ({ value }) => value || "Highlight",
  }),
  cover: fields.object(
    {
      image: imageField("Cover image"),
      alt: fields.text({ label: "Cover alt", validation: { isRequired: false } }),
    },
    { label: "Cover" },
  ),
  slider: fields.array(
    fields.object(
      {
        image: imageField("Image", true),
        alt: fields.text({ label: "Alt" }),
      },
      { label: "Slider item" },
    ),
    {
      label: "Slider",
      itemLabel: ({ fields }) => fields.alt.value || "Slider item",
    },
  ),
  gallery: fields.array(
    fields.object(
      {
        image: imageField("Image", true),
        alt: fields.text({ label: "Alt" }),
        caption: fields.text({ label: "Caption", multiline: true, validation: { isRequired: false } }),
        isBefore: fields.checkbox({ label: "Before", defaultValue: false }),
        isAfter: fields.checkbox({ label: "After", defaultValue: false }),
      },
      { label: "Gallery item" },
    ),
    {
      label: "Gallery",
      itemLabel: ({ fields }) => fields.alt.value || "Gallery item",
    },
  ),
  beforeAfter: fields.conditional(
    fields.checkbox({
      label: "Enable before / after section",
      defaultValue: false,
      description: "Turn this on to upload a dedicated before/after image pair.",
    }),
    {
      false: fields.empty(),
      true: fields.object(
        {
          before: imageField("Before image", true),
          after: imageField("After image", true),
          beforeAlt: fields.text({ label: "Before alt" }),
          afterAlt: fields.text({ label: "After alt" }),
        },
        { label: "Before / After" },
      ),
    },
  ),
  infoBlocks: fields.array(
    fields.object(
      {
        title: fields.text({ label: "Title" }),
        items: fields.array(
          fields.object(
            {
              icon: fields.select({
                label: "Icon",
                options: mdiIconOptionsWithNone,
                defaultValue: "",
              }),
              text: fields.text({ label: "Text" }),
            },
            { label: "Item" },
          ),
          {
            label: "Items",
            itemLabel: ({ fields }) => fields.text.value || "Item",
          },
        ),
      },
      { label: "Info block" },
    ),
    {
      label: "Info blocks",
      itemLabel: ({ fields }) => fields.title.value || "Info block",
    },
  ),
};

const legalSchema = {
  privacy: fields.object(
    {
      title: fields.text({ label: "Title" }),
      updated: fields.text({ label: "Updated" }),
      intro: fields.text({ label: "Intro", multiline: true }),
      sections: fields.array(
        fields.object(
          {
            title: fields.text({ label: "Section title" }),
            paragraphs: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
              label: "Paragraphs",
              itemLabel: ({ value }) => value || "Paragraph",
            }),
            list: fields.array(fields.text({ label: "List item" }), {
              label: "List",
              itemLabel: ({ value }) => value || "Item",
            }),
          },
          { label: "Section" },
        ),
        {
          label: "Sections",
          itemLabel: ({ fields }) => fields.title.value || "Section",
        },
      ),
    },
    { label: "Privacy" },
  ),
};

export default config({
  storage: {
    kind: "local",
  },

  ui: {
    brand: {
      name: "Buildframe Astro CMS",
    },
  },

  singletons: {
    globalEn: singleton({
      label: "Global EN",
      path: "src/content/global/en",
      schema: globalSchema,
    }),
    globalEl: singleton({
      label: "Global EL",
      path: "src/content/global/el",
      schema: globalSchema,
    }),
    homeEn: singleton({
      label: "Home EN",
      path: "src/content/home/en",
      schema: homeSchema,
    }),
    homeEl: singleton({
      label: "Home EL",
      path: "src/content/home/el",
      schema: homeSchema,
    }),
    aboutEn: singleton({
      label: "About EN",
      path: "src/content/about/en",
      schema: aboutSchema,
    }),
    aboutEl: singleton({
      label: "About EL",
      path: "src/content/about/el",
      schema: aboutSchema,
    }),
    contactEn: singleton({
      label: "Contact EN",
      path: "src/content/contact/en",
      schema: contactSchema,
    }),
    contactEl: singleton({
      label: "Contact EL",
      path: "src/content/contact/el",
      schema: contactSchema,
    }),
    calculatorEn: singleton({
      label: "Calculator EN",
      path: "src/content/calculator/en",
      schema: calculatorSchema,
    }),
    calculatorEl: singleton({
      label: "Calculator EL",
      path: "src/content/calculator/el",
      schema: calculatorSchema,
    }),
    headerEn: singleton({
      label: "Header EN",
      path: "src/content/navigation/en",
      schema: navigationSchema,
    }),
    headerEl: singleton({
      label: "Header EL",
      path: "src/content/navigation/el",
      schema: navigationSchema,
    }),
    legalEn: singleton({
      label: "Legal EN",
      path: "src/content/legal/en",
      schema: legalSchema,
    }),
    legalEl: singleton({
      label: "Legal EL",
      path: "src/content/legal/el",
      schema: legalSchema,
    }),
    footerEn: singleton({
      label: "Footer EN",
      path: "src/content/footer/en",
      schema: footerSchema,
    }),
    footerEl: singleton({
      label: "Footer EL",
      path: "src/content/footer/el",
      schema: footerSchema,
    }),
  },

  collections: {
    servicesEn: collection({
      label: "Services EN",
      path: "src/content/services/en/*",
      slugField: "slug",
      schema: serviceSchema,
    }),
    servicesEl: collection({
      label: "Services EL",
      path: "src/content/services/el/*",
      slugField: "slug",
      schema: serviceSchema,
    }),
    projectsEn: collection({
      label: "Projects EN",
      path: "src/content/projects/en/*",
      slugField: "slug",
      schema: projectSchema,
    }),
    projectsEl: collection({
      label: "Projects EL",
      path: "src/content/projects/el/*",
      slugField: "slug",
      schema: projectSchema,
    }),
  },
});
