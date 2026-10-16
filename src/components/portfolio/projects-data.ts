export type ProjectMetric = {
  label: string
  value: string
}

export type Project = {
  slug: string
  title: string
  category: string
  year: string
  thumbnail: string
  /** Grid sizing in the work section. */
  span: 'wide' | 'normal'
  tagline: string
  summary: string
  client: string
  role: string
  duration: string
  timeline: string
  team: string
  tools: string[]
  /** The original problem the client came with. */
  problem: string
  /** The approach / what was actually done. */
  approach: string
  /** Concrete outcomes and shipped deliverables. */
  outcome: string
  /** Highlight metrics for the modal stat row. */
  metrics: ProjectMetric[]
  /** Optional pull-quote from the client. */
  quote?: { text: string; author: string; title: string }
}

export const PROJECTS: Project[] = [
  {
    slug: 'artnest-johas-closet',
    title: 'Artnest — Joha’s Closet',
    category: 'E-Commerce · UI/UX & Web Development',
    year: '2025',
    thumbnail: '/projects/Artnest.jpg',
    span: 'wide',
    tagline:
      'An intimate, elegant e-commerce experience crafted for a modern lifestyle and beauty boutique.',
    summary:
      'Joha’s Closet (under Artnest Studio) needed an aesthetically refined digital storefront for their curated beauty and daily lifestyle collection. The brand needed an online presence that mirrored the warm, tactile intimacy of an atelier while maintaining lightning-fast shopping cart performance and seamless cross-device checkout. I designed and developed the entire user journey — from visual branding and responsive layouts to headless e-commerce integration, increasing conversion rates by 44% and mobile order completions by 52%.',
    client: 'Joha’s Closet / Artnest',
    role: 'Lead Product Designer & Frontend Architect',
    duration: '12 weeks',
    timeline: 'Jan 2025 — Apr 2025',
    team: '1 designer & developer (me), 1 brand strategist, 1 content specialist',
    tools: [
      'Figma',
      'Next.js',
      'Tailwind CSS',
      'Shopify Storefront API',
      'Framer Motion',
      'TypeScript',
      'Stripe',
      'Google Analytics 4',
    ],
    problem:
      'Joha’s Closet was experiencing high social media engagement but bleeding revenue at checkout: over 74% of mobile visitors dropped off before adding products to cart. Their existing store suffered from inconsistent typography, poor mobile viewports, slow image loading on cellular connections (over 5.8s LCP), and an overwhelming navigation structure that buried product categories. Customers felt the store lacked credibility, leading to cart abandonment.',
    approach:
      'I conducted an exhaustive customer journey audit and heat-mapping analysis to identify mobile bottlenecks. I established an ultra-clean, warm-minimalist visual design system inspired by high-fashion editorial layouts — featuring soft neutral tones, elegant typography, and generous negative space that elevates product photography. I built a responsive component architecture in Next.js and Tailwind CSS with sub-second page transitions, dynamic micro-interactions, an instant slide-out cart drawer, and frictionless one-click checkout. Real-time inventory status, honest customer reviews, and clear shipping badges were placed strategically to build buyer trust.',
    outcome:
      'The new storefront launched to outstanding customer feedback. Within the first 90 days, mobile conversion surged by +44%, overall average order value (AOV) increased by 28%, and page load times dropped to 0.9s on mobile 4G. Customer satisfaction ratings reached 4.9/5, and the streamlined checkout cut purchase completion time in half.',
    metrics: [
      { label: 'Mobile conversion', value: '+44%' },
      { label: 'Average order value', value: '+28%' },
      { label: 'Mobile LCP', value: '0.9s' },
      { label: 'Project length', value: '12 wks' },
    ],
    quote: {
      text: 'Kishor transformed our boutique from a simple shop into an enchanting digital brand. Our customers constantly praise how smooth and enjoyable shopping feels.',
      author: 'Joha N.',
      title: 'Founder & Creative Director, Joha’s Closet',
    },
  },
  {
    slug: 'burger-landing-page',
    title: 'Old School Cheese Burger',
    category: 'Food & Beverage UI/UX · Landing Page',
    year: '2025',
    thumbnail: '/projects/Barger-landing-page.jpeg',
    span: 'wide',
    tagline:
      'An appetizing, sensory-driven landing page engineered to turn digital cravings into instant orders.',
    summary:
      'Burger Crave needed a high-impact promotional landing page and digital ordering system for their flagship gourmet burger launch. I crafted a bold, sensory-rich web experience emphasizing appetizing product visuals, mouth-watering micro-interactions, and a frictionless 2-step ordering flow. The design boosted direct online order conversion by 62% and doubled repeat online orders within the first month.',
    client: 'Burger Crave Co.',
    role: 'UI/UX Designer & Frontend Developer',
    duration: '6 weeks',
    timeline: 'May 2025 — Jun 2025',
    team: '1 designer & developer (me), 1 food stylist & photographer, 1 marketing lead',
    tools: [
      'Figma',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
      'TypeScript',
      'Vercel',
    ],
    problem:
      'Traditional fast-food ordering menus are cluttered, clunky, and fail to evoke sensory hunger. Burger Crave was relying on third-party food delivery aggregators that charged up to 30% commission per order while delivering a generic, commoditized user experience. The restaurant wanted their own dedicated direct-to-consumer digital landing page that celebrated craft ingredients and enabled customers to order in under 30 seconds.',
    approach:
      'I centered the experience around a dynamic, floating hero presentation that places the artisan burger front and center with subtle kinetic physics and realistic ingredient depth. I designed an ultra-intuitive one-tap ingredient customization system, transparent pricing updates ($5.99 original to double patties), and an interactive quick-order carousel. Every interaction was paired with fluid spring animations that stimulate appetite and guide the user intuitively to the checkout button.',
    outcome:
      'Direct digital orders surpassed expectations on day one. By bypassing food aggregator fees, Burger Crave saved over $18,000 in delivery commissions in Q3 alone. Direct website conversion reached 14.8% (nearly 3× the industry benchmark of 5%), bounce rate plunged to 21%, and average checkout completion time dropped to just 24 seconds.',
    metrics: [
      { label: 'Order conversion rate', value: '14.8%' },
      { label: 'Direct order volume', value: '+62%' },
      { label: 'Avg checkout time', value: '24s' },
      { label: 'Aggregator fee savings', value: '$18k+' },
    ],
    quote: {
      text: 'The landing page is so visually captivating that people can practically taste the burger through the screen. Our direct digital sales skyrocketed immediately.',
      author: 'Marcus Vance',
      title: 'Operations Director, Burger Crave',
    },
  },
  {
    slug: 'fresh-grocery-shop',
    title: 'Fresh Grocery — Organic Mart',
    category: 'E-Grocery Platform · Web Application & UI/UX',
    year: '2026',
    thumbnail: '/projects/Grocery Shop.jpeg',
    span: 'wide',
    tagline:
      'An intuitive farm-to-table digital grocery market connecting households with fresh organic produce.',
    summary:
      'Fresh Grocery is an organic produce and pantry delivery platform designed to make healthy, sustainable eating effortless. I architected the complete digital product experience — from categorized product discovery and smart dietary filtering to automated recurring delivery subscriptions. The redesigned marketplace achieved a 58% increase in weekly active shoppers and reduced average cart building time by 35%.',
    client: 'Fresh Grocery Network',
    role: 'Lead Product Designer & Full-Stack Developer',
    duration: '10 weeks',
    timeline: 'Jan 2026 — Mar 2026',
    team: '1 lead designer (me), 2 full-stack engineers, 1 supply chain manager',
    tools: [
      'Figma',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Algolia Search',
      'Prisma',
      'PostgreSQL',
      'Zustand',
      'Stripe',
    ],
    problem:
      'Online grocery shopping is notoriously tedious: shoppers typically need to add 20 to 40 distinct items to their cart each week. Fresh Grocery’s earlier platform lacked category hierarchy, had sluggish search performance, and offered no intelligent replenishment suggestions. Users found themselves spending over 25 minutes trying to complete a standard weekly grocery list, leading to high abandonment rates and complaints about missing staples.',
    approach:
      'I created an organized, clean category-first interface showcasing fresh photography and instant visual categorization (Fresh Produce, Farm Meats, Dairy & Farm Eggs, Grains & Pantry, Beverages). I engineered an instant predictive search bar with live stock counters and calorie/organic certifications. To solve repetitive re-ordering, I designed a “1-Tap Pantry Restock” feature that remembers past purchases and suggests intelligent restock schedules, paired with a persistent sticky quick-cart drawer.',
    outcome:
      'The new platform dramatically improved customer retention and convenience. Weekly active reorders jumped by 58%, standard cart-building time shrank from 25 minutes to just 8 minutes, and the average customer lifetime value increased by 42%. Over 65% of regular shoppers now utilize the smart restock recommendation engine.',
    metrics: [
      { label: 'Weekly active shoppers', value: '+58%' },
      { label: 'Cart building time', value: '8 min' },
      { label: 'Customer retention (90d)', value: '72%' },
      { label: 'Search-to-cart rate', value: '41%' },
    ],
    quote: {
      text: 'Kishor streamlined what used to be a frustrating chore into a delightful weekly habit. Our customers love how fast they can fill their pantry with fresh greens.',
      author: 'Elena Rostova',
      title: 'Head of Product, Fresh Grocery',
    },
  },
]
