import React from "react";
import { SITE_URL } from "../config";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Vastu Decor & Home Solutions",
  url: SITE_URL,
  logo: "https://res.cloudinary.com/dkv3bx51z/image/upload/v1744996433/logo_ueort2.png",
  description:
    "Expert interior design, painting, waterproofing, and renovation services in Pune. Residential and commercial spaces.",
  foundingDate: "2020",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9545437436",
    email: "vastudecorandhomesolutions@gmail.com",
    areaServed: "Pune, Maharashtra",
    contactType: "customer service",
    availableLanguage: "English, Hindi, Marathi",
  },
  sameAs: [
    "https://www.instagram.com/vastu_decor_balewadi",
  ],
};

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Vastu Decor & Home Solutions",
  image: "https://res.cloudinary.com/dkv3bx51z/image/upload/v1744996422/heroimage3_r12q0f.jpg",
  url: SITE_URL,
  telephone: "+91-9545437436",
  email: "vastudecorandhomesolutions@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop no 1, ground floor, Moze College, Plot no 2627",
    addressLocality: "Balewadi",
    addressRegion: "Pune",
    addressCountry: "IN",
    postalCode: "411045",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 18.5591,
    longitude: 73.7776,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "450",
    bestRating: "5",
  },
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Vastu Decor & Home Solutions",
  url: SITE_URL,
  serviceType: [
    "Interior Design",
    "Interior Painting",
    "Exterior Painting",
    "Waterproofing",
    "Kitchen Remodeling",
    "Tile Installation",
    "Plumbing Services",
    "Deep Cleaning",
  ],
  areaServed: {
    "@type": "City",
    name: "Pune",
    "@id": "https://en.wikipedia.org/wiki/Pune",
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What interior design services does Vastu Decor offer in Pune?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vastu Decor & Home Solutions offers interior design, interior and exterior painting, waterproofing, kitchen remodeling, tile installation, plumbing services, and deep cleaning. We serve both residential and commercial spaces in Pune and surrounding areas.",
      },
    },
    {
      "@type": "Question",
      name: "How can I get a free consultation for my home renovation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can contact us via our website contact form, call +91-9545437436, or email vastudecorandhomesolutions@gmail.com to schedule a free consultation. We respond within 24 hours.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Vastu Decor & Home Solutions located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We are located at Shop no 1, ground floor, Moze College, Plot no 2627, Balewadi, Pune, Maharashtra 411045. We serve clients across Pune and nearby areas.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide waterproofing and painting services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We provide both interior and exterior painting with weather-resistant finishes, and professional waterproofing to protect your property from moisture damage.",
      },
    },
  ],
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Vastu Decor & Home Solutions",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/?contact=1`,
    },
    "query-input": "required name=contact",
  },
};

const schemas = [
  ORGANIZATION_SCHEMA,
  LOCAL_BUSINESS_SCHEMA,
  SERVICE_SCHEMA,
  FAQ_SCHEMA,
  WEBSITE_SCHEMA,
];

export function JsonLd() {
  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
