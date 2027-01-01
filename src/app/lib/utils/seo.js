/**
 * SEO Metadata Utilities
 * Centralized functions for generating consistent SEO metadata across the site
 */

const SITE_NAME = "Isarva Infotech";
const SITE_URL = "https://www.isarvait.com";
const DEFAULT_DESCRIPTION = "Premium web design, development, and software solutions. Specializing in Next.js, React, WordPress, ERP, CRM, HRMS, and custom software development.";

const getMimeType = (imgUrl = "") => {
  const clean = imgUrl.toLowerCase().split("?")[0];
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".webp")) return "image/webp";
  if (clean.endsWith(".svg")) return "image/svg+xml";
  if (clean.endsWith(".gif")) return "image/gif";
  return "image/jpeg";
};

const ORG_ID = `${SITE_URL}#organization`;
const WEBSITE_ID = `${SITE_URL}#website`;

const toAbsoluteUrl = (pathOrUrl = "") => {
  if (!pathOrUrl) return "";
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
};

const extractNumericPrice = (value) => {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value.trim());
    if (Number.isFinite(parsed) && parsed >= 0) return parsed;
  }
  return null;
};

const normalizeKeywords = (keywords) => {
  if (!Array.isArray(keywords)) return "";
  return [...new Set(keywords.map((k) => (typeof k === "string" ? k.trim() : "")).filter(Boolean))].join(", ");
};

const getOrganizationRef = () => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
});

export function generateMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  image = `${SITE_URL}/isarva-og.jpg`,
  url = SITE_URL,
  type = "website",
  noIndex = false,
}) {
  const isAbsoluteTitleObj =
    title && typeof title === "object" && typeof title.absolute === "string";
  const rawTitle = isAbsoluteTitleObj
    ? title.absolute.trim()
    : typeof title === "string"
      ? title.trim()
      : "";
  const alreadyBranded = /\|\s*Isarva\b[^|]*$/i.test(rawTitle);
  const fullTitle = rawTitle
    ? isAbsoluteTitleObj || alreadyBranded
      ? rawTitle
      : `${rawTitle} | ${SITE_NAME}`
    : SITE_NAME;
  const canonicalUrl = url.startsWith('http') ? url : `${SITE_URL}${url}`;
  const rawImageUrl = image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;
  const safeImageUrl = encodeURI(decodeURI(rawImageUrl));

  return {
    title: isAbsoluteTitleObj ? { absolute: rawTitle } : fullTitle,
    description,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: safeImageUrl,
          secureUrl: safeImageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
          type: getMimeType(safeImageUrl),
        },
      ],
      locale: "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [safeImageUrl],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: "/Favicon.png",
      shortcut: "/Favicon.png",
      apple: "/apple-touch-icon.png",
    },
  };
}

export function generateProductMetadata(product) {
  const isNoIndex =
    product.noIndex === true ||
    product.slug?.includes("-staging") ||
    product.slug?.includes("-old");
  const prefix = product.slug?.includes("-staging") ? "[STAGING] " : product.slug?.includes("-old") ? "[OLD] " : "";
  const seoTitle = product.seoTitle || product.title;
  const seoDescription =
    product.metaDescription || product.shortDescription || product.description;
  const ogImage = product.ogImage
    ? product.ogImage.startsWith("http")
      ? product.ogImage
      : `${SITE_URL}${product.ogImage}`
    : product.heroImage
      ? product.heroImage.startsWith("http")
        ? product.heroImage
        : `${SITE_URL}${product.heroImage}`
      : product.image
        ? product.image.startsWith("http")
          ? product.image
          : `${SITE_URL}${product.image}`
        : `${SITE_URL}/isarva-og.jpg`;

  return generateMetadata({
    title: `${prefix}${seoTitle}`,
    description: seoDescription,
    keywords: [
      product.title,
      product.tagline,
      product.category,
      ...(product.keywords || []),
      ...(product.features?.slice(0, 6) || []),
      "software solution",
      "business software",
      "Isarva Infotech",
    ],
    image: ogImage,
    url: `/product/${product.slug}`,
    type: "website",
    noIndex: isNoIndex,
  });
}

export function generateServiceMetadata(service) {
  const isStaging = service.slug?.includes("-staging");
  const isNoIndex = isStaging || !!service.noIndex;
  const seoTitle = service.seoTitle || service.title;
  const seoDescription = service.metaDescription || service.shortDescription || service.description;
  const ogImage = service.ogImage
    ? service.ogImage.startsWith("http")
      ? service.ogImage
      : `${SITE_URL}${service.ogImage}`
    : service.heroImage
      ? service.heroImage.startsWith("http")
        ? service.heroImage
        : `${SITE_URL}${service.heroImage}`
      : `${SITE_URL}/isarva-og.jpg`;

  return generateMetadata({
    title: isStaging ? `[STAGING] ${seoTitle}` : seoTitle,
    description: seoDescription,
    keywords: [
      service.title,
      ...(service.keywords || []),
      ...(service.technologies || []),
      ...service.features?.map(f => (typeof f === "string" ? f : f.title || "")).slice(0, 6) || [],
      "professional services",
      "IT services",
      "Isarva Infotech",
    ],
    image: ogImage,
    url: `/service/${service.slug}`,
    noIndex: isNoIndex,
  });
}

export function generateIndustryMetadata(industry) {
  const isNoIndex = !!industry.noIndex;
  const ogImage = industry.ogImage
    ? industry.ogImage.startsWith("http")
      ? industry.ogImage
      : `${SITE_URL}${industry.ogImage}`
    : industry.heroImage
      ? industry.heroImage.startsWith("http")
        ? industry.heroImage
        : `${SITE_URL}${industry.heroImage}`
      : `${SITE_URL}/isarva-og.jpg`;

  return generateMetadata({
    title: industry.seoTitle || industry.title,
    description: industry.metaDescription || industry.shortDescription || industry.description,
    keywords: [
      industry.title,
      "industry solutions",
      "vertical software",
      "business transformation",
    ],
    url: `/industry/${industry.slug}`,
    image: ogImage,
    noIndex: isNoIndex,
  });
}

export function generateBlogMetadata(post) {
  const tags = Array.isArray(post.tags) ? post.tags : [];
  return generateMetadata({
    title: post.title,
    description: post.excerpt,
    keywords: [...tags, "blog", "insights", "tech articles"],
    url: `/blog/${post.slug}`,
    type: "article",
  });
}

// Shorten on a word boundary so search results do not cut text mid-word
const truncate = (text, max) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:&–-]+$/, "")}…`;
};

// Search titles should stay within 60 characters
const jobTitle = (title) => {
  const short = title.replace(/\s*\([^)]*\)/g, "").trim();
  const options = [
    `${title} - Careers | ${SITE_NAME}`,
    `${title} | ${SITE_NAME}`,
    `${title} | Isarva`,
    `${short} | Isarva`,
  ];
  return options.find((option) => option.length <= 60) || truncate(short, 60);
};

export function generateJobMetadata(job) {
  return generateMetadata({
    title: { absolute: jobTitle(job.title) },
    description: truncate(`Join our team as ${job.title}. ${job.description || ""}`, 158),
    keywords: [job.title, job.category, "careers", "job opening", "hiring"],
    url: `/career/${job.slug}`,
    image: "https://www.isarvait.com/Services/Training/training_mentors_team_indian.png",
  });
}

// JSON-LD Schema generators for rich snippets
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/isarva-og.jpg`,
    description: DEFAULT_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+919902863697",
      contactType: "Customer Service",
    },
  };
}

export function generateBreadcrumbSchema(product) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: `${SITE_URL}/product/${product.slug}`,
      },
    ],
  };
}

export function generateServiceBreadcrumbSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_URL}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${SITE_URL}/service/${service.slug}`,
      },
    ],
  };
}

export function generateBreadcrumbListSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: toAbsoluteUrl(entry.url),
    })),
  };
}

export function generateIndustryBreadcrumbSchema(industry) {
  return generateBreadcrumbListSchema([
    { name: "Home", url: SITE_URL },
    { name: "Industries", url: "/industries" },
    { name: industry.title, url: `/industry/${industry.slug}` },
  ]);
}

export function generateServiceSchema(service) {
  const serviceUrl = `${SITE_URL}/service/${service.slug}`;
  const description = service.metaDescription || service.shortDescription || service.description;
  const keywords = normalizeKeywords(service.keywords);
  const price = extractNumericPrice(service.price);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.title || service.seoTitle,
    url: serviceUrl,
    serviceType: service.title,
    provider: getOrganizationRef(),
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };

  if (description) schema.description = description;
  if (keywords) schema.keywords = keywords;
  if (price !== null) {
    schema.offers = {
      "@type": "Offer",
      price,
      priceCurrency: service.priceCurrency || "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/contact`,
    };
  }

  return schema;
}

export function generateProductSchema(product) {
  const productUrl = `${SITE_URL}/product/${product.slug}`;
  const description = product.metaDescription || product.shortDescription || product.description;
  const keywords = normalizeKeywords(product.keywords);
  const price = extractNumericPrice(product.price);

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${productUrl}#software`,
    name: product.title || product.seoTitle,
    url: productUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    provider: getOrganizationRef(),
  };

  if (description) schema.description = description;
  if (Array.isArray(product.features) && product.features.length > 0) {
    schema.featureList = product.features;
  }
  if (keywords) schema.keywords = keywords;
  if (price !== null) {
    schema.offers = {
      "@type": "Offer",
      price,
      priceCurrency: product.priceCurrency || "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/contact`,
    };
  }

  return schema;
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: getOrganizationRef(),
  };
}

export function generateHardwareProductSchema({
  name,
  description,
  url,
  image,
  category = "Industrial IoT Hardware",
  keywords,
} = {}) {
  const canonicalUrl = toAbsoluteUrl(url);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonicalUrl}#product`,
    name,
    url: canonicalUrl,
    category,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    manufacturer: getOrganizationRef(),
  };

  if (description) schema.description = description;
  if (image) schema.image = encodeURI(decodeURI(toAbsoluteUrl(image)));
  const normalizedKeywords = normalizeKeywords(keywords);
  if (normalizedKeywords) schema.keywords = normalizedKeywords;

  return schema;
}

export function generateCaseStudySchema({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
} = {}) {
  const canonicalUrl = toAbsoluteUrl(url);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonicalUrl}#article`,
    headline: title,
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: getOrganizationRef(),
    publisher: {
      ...getOrganizationRef(),
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/isarva-og.jpg`,
      },
    },
  };

  if (description) schema.description = description;
  if (image) schema.image = encodeURI(decodeURI(toAbsoluteUrl(image)));
  if (datePublished) schema.datePublished = datePublished;
  if (dateModified) schema.dateModified = dateModified;

  return schema;
}

export function generateAboutPageSchema({
  title = `About ${SITE_NAME}`,
  description = DEFAULT_DESCRIPTION,
  url = "/about",
} = {}) {
  const canonicalUrl = toAbsoluteUrl(url);
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${canonicalUrl}#aboutpage`,
    name: title,
    description,
    url: canonicalUrl,
    isPartOf: {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: getOrganizationRef(),
    mainEntity: getOrganizationRef(),
  };
}

export function generateContactPageSchema({
  title = `Contact ${SITE_NAME}`,
  description = DEFAULT_DESCRIPTION,
  url = "/contact",
} = {}) {
  const canonicalUrl = toAbsoluteUrl(url);
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${canonicalUrl}#contactpage`,
    name: title,
    description,
    url: canonicalUrl,
    isPartOf: {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: getOrganizationRef(),
    mainEntity: getOrganizationRef(),
  };
}

export function generateArticleSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/isarva-og.jpg`,
      },
    },
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
  };
}

export function generateJobPostingSchema(job) {
  const isIntern = /intern/i.test(job.jobType || "");
  const isRemote = /remote/i.test(job.location || "");
  const city = (job.location || "Bangalore").split(",")[0].trim();

  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    employmentType: isIntern ? "INTERN" : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: SITE_NAME,
      sameAs: SITE_URL,
    },
    directApply: true,
  };

  if (job.postedDate) {
    schema.datePosted = job.postedDate;
  }

  if (isRemote) {
    schema.jobLocationType = "TELECOMMUTE";
    schema.applicantLocationRequirements = {
      "@type": "Country",
      name: "IN",
    };
  } else {
    schema.jobLocation = {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    };
  }

  return schema;
}
