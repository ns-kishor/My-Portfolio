/**
 * Schema.org JSON-LD structured data for NS Kishor (Kishor Biswas) Official Portfolio
 * Validated against Schema.org vocabulary and Google Rich Results guidelines.
 */

export const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://ns-kishor.me/#person',
  name: 'Kishor Biswas',
  alternateName: ['NS Kishor', 'ns kishor', 'কিশোর বিশ্বাস'],
  url: 'https://ns-kishor.me',
  image: 'https://ns-kishor.me/kishor-biswas-logo.png',
  jobTitle: 'UI/UX Designer & Creative Professional',
  description:
    'Kishor Biswas (কিশোর বিশ্বাস), known professionally as NS Kishor, is a UI/UX Designer, Frontend Developer, and CDO & Co-Founder of Etarnity Global Innovation (EGI) based in Khulna, Bangladesh.',
  worksFor: {
    '@type': 'Organization',
    name: 'Etarnity Global Innovation',
    url: 'https://etarnity.com',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Khulna',
    addressRegion: 'Khulna Division',
    addressCountry: 'BD',
  },
  email: 'ns.kishorbiswas@gmail.com',
  telephone: '+8801402585503',
  sameAs: [
    'https://github.com/ns-kishor',
    'https://www.linkedin.com/in/kishor-biswas-19504b281',
    'https://www.behance.net/nskishorbiswas',
    'https://x.com/Kishor_Biswas19',
    'https://www.instagram.com/kishor_biswas19',
  ],
  knowsAbout: [
    'UI/UX Design',
    'User Experience Design',
    'User Interface Design',
    'Product Design',
    'Design Systems',
    'Figma',
    'Frontend Development',
    'React',
    'Next.js',
    'Tailwind CSS',
    'JavaScript',
    'TypeScript',
    'Interaction Design',
    'Wireframing & Prototyping',
    'Web Design Bangladesh',
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Prompt Engineering with GitHub Copilot',
      recognizedBy: {
        '@type': 'Organization',
        name: 'GitHub Copilot',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Python Programming Award',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Python Institute',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'UI/UX Design Certificate',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Design Institute',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Data Visualisation',
      recognizedBy: {
        '@type': 'Organization',
        name: 'TATA',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Gemini Educator',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Google',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Generative AI Studio',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Google Cloud',
      },
    },
  ],
}

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://ns-kishor.me/#website',
  url: 'https://ns-kishor.me',
  name: 'NS Kishor Portfolio',
  alternateName: [
    'Kishor Biswas Portfolio',
    'NS Kishor Official Website',
    'কিশোর বিশ্বাস পোর্টফোলিও',
  ],
  description:
    'Official personal brand and portfolio of NS Kishor (Kishor Biswas / কিশোর বিশ্বাস) — UI/UX Designer, Frontend Developer, and Creative Professional from Bangladesh.',
  publisher: {
    '@id': 'https://ns-kishor.me/#person',
  },
  inLanguage: ['en-US', 'bn-BD'],
}

export const PROFILE_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': 'https://ns-kishor.me/about#webpage',
  url: 'https://ns-kishor.me/about',
  name: 'About NS Kishor (Kishor Biswas) | Professional Biography & Design Leadership',
  isPartOf: {
    '@id': 'https://ns-kishor.me/#website',
  },
  mainEntity: {
    '@id': 'https://ns-kishor.me/#person',
  },
  description:
    'Verified professional biography, credentials, design philosophy, leadership experience, and background of NS Kishor (Kishor Biswas / কিশোর বিশ্বাস).',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://ns-kishor.me',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About',
        item: 'https://ns-kishor.me/about',
      },
    ],
  },
}

export const PORTFOLIO_WORKS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': 'https://ns-kishor.me/#featured-works',
  name: 'Featured UI/UX & Web Design Projects by NS Kishor',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'CreativeWork',
        name: "Joba's Closet",
        headline: "Joba's Closet — Modern E-Commerce Boutique & Beauty Platform",
        creator: { '@id': 'https://ns-kishor.me/#person' },
        description:
          "An intimate, elegant e-commerce experience crafted for a modern lifestyle and beauty boutique with custom design system and mobile-first architecture.",
        url: 'https://ns-kishor.me/#work',
        image: 'https://ns-kishor.me/projects/JobasCloset.jpg',
        dateCreated: '2026',
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'CreativeWork',
        name: 'Old School Cheese Burger',
        headline: 'Old School Cheese Burger — High-Conversion Landing Page & Digital Ordering',
        creator: { '@id': 'https://ns-kishor.me/#person' },
        description:
          'Sensory-driven culinary landing page engineered with kinetic physics and 2-step ordering flow that increased direct orders by 62%.',
        url: 'https://ns-kishor.me/#work',
        image: 'https://ns-kishor.me/projects/Barger-landing-page.jpeg',
        dateCreated: '2026',
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'CreativeWork',
        name: 'Fresh Grocery — Organic Mart',
        headline: 'Fresh Grocery — Farm-to-Table E-Grocery Platform & Design System',
        creator: { '@id': 'https://ns-kishor.me/#person' },
        description:
          'Farm-to-table digital grocery market with smart predictive search, automated pantry replenishment, and accessible component library.',
        url: 'https://ns-kishor.me/#work',
        image: 'https://ns-kishor.me/projects/Grocery Shop.jpeg',
        dateCreated: '2026',
      },
    },
  ],
}

