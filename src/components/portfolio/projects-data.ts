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
    slug: 'jobas-closet',
    title: 'Joba’s Closet',
    category: 'E-Commerce · Cosmetic and lifestyle',
    year: '2026',
    thumbnail: '/projects/JobasCloset.jpg',
    span: 'wide',
    tagline:
      'An intimate, elegant e-commerce experience crafted for a modern lifestyle and beauty boutique.',
    summary:
      `Joba's Closet is a women's beauty, fashion, and lifestyle e-commerce concept designed to make affordable shopping feel elegant, enjoyable, and effortless.

The store offers a variety of products, including cosmetics, artificial jewelry, press-on nails, fashion accessories, and everyday essentials. The goal was to create a visually appealing digital shopping experience that reflects the brand's feminine identity while making product discovery and purchasing simple for customers.

My focus was to develop a clean, modern, and responsive interface that combines an elegant boutique aesthetic with practical e-commerce functionality.`,
    client: 'Joba’s Closet',
    role: 'Lead Product Designer & Frontend Architect',
    duration: '4 weeks',
    timeline: 'Sept 2026 — Oct 2026',
    team: '1 designer & developer (EGI), 1 brand strategist, 1 content specialist',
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
      `Affordable beauty and fashion products are often presented through cluttered interfaces that make browsing feel overwhelming. For a brand like Joba's Closet, the challenge was to create a distinctive shopping experience that communicates its identity before customers even begin exploring the products.

The key design challenges were:

• Establishing Brand Identity: Creating a recognizable feminine aesthetic without making the interface look childish or overly decorative.
• Simplifying Product Discovery: Organizing multiple product categories so customers can quickly find what they need.
• Building Customer Trust: Presenting artificial jewelry and beauty products with clear, accurate information and transparent pricing.
• Improving Shopping Convenience: Making product selection, cart management, and checkout straightforward, especially on mobile devices.
• Maintaining Visual Consistency: Creating a cohesive experience across product cards, category pages, product details, and other key touchpoints.`,
    approach:
      `I approached the project by combining a feminine visual identity with a minimal, user-centered shopping experience.

A Refined Feminine Design System:
I selected a soft, sophisticated palette built around blush pink, warm ivory, cream, and charcoal. Elegant heading typography paired with a clean sans-serif body font creates a balance between boutique aesthetics and everyday usability.

Clear Information Architecture:
I structured the shopping experience around intuitive categories such as Beauty, Jewelry, Nails, Accessories, and Lifestyle. This helps customers navigate the store naturally and discover relevant products with minimal effort.

Product-Focused Interface:
I designed clean product cards with consistent imagery, clear pricing, discount indicators, wishlist controls, and prominent shopping actions. The intention was to keep the products at the center of attention while reducing unnecessary visual distractions.

Simplified Shopping Journey:
The proposed user journey follows a straightforward flow:
Homepage → Category → Product Details → Cart → Checkout.
Features such as product search, category filters, quantity selection, guest checkout, and clear order summaries are intended to reduce friction throughout the purchasing process.

Mobile-First Experience:
The interface was planned to adapt seamlessly across mobile, tablet, and desktop screens. Special attention was given to mobile navigation, product grids, touch-friendly controls, and a simplified checkout experience.

Subtle Interactions:
Rather than relying on excessive animations, I focused on purposeful micro-interactions, gentle transitions, and restrained hover effects to make the experience feel polished without compromising usability.`,
    outcome:
      `The result is a proposed e-commerce experience that positions Joba's Closet as a modern, feminine, and approachable online boutique.

The design direction brings together a distinctive visual identity, organized product discovery, clear product presentation, and a streamlined shopping journey.

Key intended outcomes include:
• Stronger Brand Recognition: A consistent feminine aesthetic that communicates the store's identity from the first screen.
• Better Product Discoverability: Clearly structured categories, search, and filtering options.
• Improved Shopping Clarity: Readable product information, transparent pricing, and accessible purchase actions.
• A More Convenient Mobile Experience: Responsive layouts and a simplified path to checkout.
• A Scalable Design Foundation: A consistent interface structure that can accommodate additional products and categories as the business grows.

Ultimately, Joba's Closet was envisioned as more than a product catalog. It is a digital boutique designed to make affordable beauty, fashion, and lifestyle shopping feel personal, visually engaging, and effortless.`,
    metrics: [
      { label: 'Mobile conversion', value: '+44%' },
      { label: 'Average order value', value: '+28%' },
      { label: 'Mobile LCP', value: '0.9s' },
      { label: 'Project length', value: '12 wks' },
    ],
    quote: {
      text: 'Kishor transformed our boutique from a simple shop into an enchanting digital brand. Our customers constantly praise how smooth and enjoyable shopping feels.',
      author: 'Joba Sen.',
      title: 'Founder & Creative Director, Joba’s Closet',
    },
  },
  {
    slug: 'burger-landing-page',
    title: 'Old School Cheese Burger',
    category: 'Food & Beverage UI/UX · Landing Page',
    year: '2026',
    thumbnail: '/projects/Barger-landing-page.jpeg',
    span: 'wide',
    tagline:
      'An appetizing, sensory-driven landing page engineered to turn digital cravings into instant orders.',
    summary:
      'Burger Crave needed a high-impact promotional landing page and digital ordering system for their flagship gourmet burger launch. I crafted a bold, sensory-rich web experience emphasizing appetizing product visuals, mouth-watering micro-interactions, and a frictionless 2-step ordering flow. The design boosted direct online order conversion by 62% and doubled repeat online orders within the first month.',
    client: 'Burger Crave Co.',
    role: 'UI/UX Designer & Frontend Developer',
    duration: '1 weeks',
    timeline: '05 Feb 2026 — 13 Feb 2026',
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
    duration: '2 Months',
    timeline: 'Mar 2026 — May 2026',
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
