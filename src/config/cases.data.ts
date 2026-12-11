export const CASES_DATA = [
  {
    slug: "storedock",
    name: "StoreDock",
    tagline: "Inventory that actually keeps up with your stores.",
    category: "SaaS Platform",
    type: "Inventory Management",
    year: "2026",

    url: "https://store-dock.vercel.app/",
    image: "/storedock-home.png",

    description:
      "An inventory management platform that helps small businesses monitor stock, organise shelves, manage multiple locations, and make informed operational decisions.",

    overview:
      "StoreDock is an inventory management solution designed for small and growing businesses. Instead of relying on spreadsheets and disconnected tools, business owners can manage products, monitor stock levels, and understand inventory performance through a centralised dashboard.",

    problem:
      "Small businesses often struggle to maintain accurate inventory across multiple locations. Manual spreadsheets make it difficult to track stock movements, identify low-stock products, understand inventory value, and coordinate restocking between locations.",

    goals: [
      "Centralise inventory management.",
      "Make stock levels easy to understand visually.",
      "Support businesses operating multiple locations.",
      "Identify low-stock and out-of-stock products.",
      "Provide actionable inventory analytics.",
      "Make onboarding simple for non-technical business owners.",
    ],

    features: [
      {
        name: "Multi-Store Management",
        description:
          "Manage multiple business locations from a single dashboard, switch between stores, and compare their performance.",
      },
      {
        name: "Visual Shelf Organiser",
        description:
          "Represent inventory through a visual shelf layout instead of traditional spreadsheet-style lists. Products are identified using colour-coded stock indicators.",
      },
      {
        name: "Smart Stock Alerts",
        description:
          "Monitor low-stock and out-of-stock products using configurable thresholds at store and shelf level.",
      },
      {
        name: "Inventory Analytics",
        description:
          "Dashboard visualisations for stock movements, inventory value, best-selling categories, and other inventory metrics.",
      },
      {
        name: "Store Templates",
        description:
          "Pre-built store templates for different business types, including grocery stores, pet shops, electronics, toy shops, and others.",
      },
      {
        name: "Product Management",
        description:
          "Organise and monitor products within individual store inventories.",
      },
      {
        name: "Stock Status Indicators",
        description:
          "Green indicates healthy stock, amber indicates low stock, and red identifies out-of-stock products.",
      },
      {
        name: "Inventory Overview",
        description:
          "A central dashboard displaying product counts, low-stock items, out-of-stock items, inventory value, and recent stock movements.",
      },
      {
        name: "Data Export",
        description:
          "CSV export functionality is included in the premium offering.",
      },
      {
        name: "Subscription Management",
        description:
          "A pricing model offering a free single-location tier and a premium plan for growing multi-location businesses.",
      },
    ],

    process: [
      {
        step: "01",
        title: "Product Discovery",
        description:
          "Defined the target audience as small business owners who need practical inventory management rather than complex enterprise warehouse software.",
      },
      {
        step: "02",
        title: "Product Architecture",
        description:
          "Structured the experience around stores, shelves, products, stock levels, alerts, and analytics. Established a central dashboard as the primary entry point.",
      },
      {
        step: "03",
        title: "Dashboard & UX Design",
        description:
          "Designed a visual-first inventory experience, using dashboards, stock indicators, and shelf representations to make information easier to understand.",
      },
      {
        step: "04",
        title: "Inventory Experience",
        description:
          "Developed the product experience around product organisation, stock monitoring, location management, and inventory visibility.",
      },
      {
        step: "05",
        title: "Analytics & Alerts",
        description:
          "Designed the information architecture for stock movement insights, inventory valuation, and configurable stock-level notifications.",
      },
      {
        step: "06",
        title: "Business Model",
        description:
          "Structured the product around a free single-store offering and a premium tier for businesses requiring more locations and advanced capabilities.",
      },
      {
        step: "07",
        title: "Testing & Refinement",
        description:
          "Reviewed the inventory workflows, dashboard hierarchy, and visual stock representations to keep the product approachable for small business teams.",
      },
    ],

    challenges: [
      {
        title: "Making inventory easier to understand",
        problem:
          "Traditional inventory tables can make it difficult to quickly identify which products need attention.",
        solution:
          "Introduced a visual shelf-organising concept with colour-coded stock indicators, allowing users to understand inventory conditions at a glance.",
      },
      {
        title: "Supporting multiple locations",
        problem:
          "Managing separate store inventories can create fragmented information and make stock comparisons difficult.",
        solution:
          "Designed a centralised multi-store experience with location switching and side-by-side performance comparisons.",
      },
      {
        title: "Preventing stock surprises",
        problem:
          "Businesses need to identify products that are running low before they become unavailable.",
        solution:
          "Introduced configurable stock thresholds and low-stock and out-of-stock alert concepts.",
      },
      {
        title: "Keeping the product accessible",
        problem:
          "Small business owners may not have experience with complex inventory software.",
        solution:
          "Focused the product experience on visual representations, straightforward dashboards, and pre-built store templates.",
      },
    ],

    results: [
      "A structured inventory management product concept.",
      "Visual stock organisation instead of spreadsheet-only inventory.",
      "Multi-location inventory management.",
      "Centralised inventory analytics.",
      "A tiered pricing model for different business needs.",
    ],

    stack: {
      frontend: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Recharts",
        "Motion",
      ],
      backend: ["Next.js", "Better Auth", "Stripe", "Resend"],
      database: ["PostgreSQL", "Prisma"],
      infrastructure: ["Vercel"],
      tools: ["React Hook Form", "Zod", "React Email"],
    },
  },

  {
    slug: "bloom",
    name: "Bloom",
    tagline: "Build your knowledge, not just your audience.",
    category: "Web Application",
    type: "Developer Knowledge Platform",
    year: "2026",

    url: "https://bloom-delta-ochre.vercel.app/",
    image: "/bloom-home.png",

    description:
      "A developer knowledge-sharing platform where users can publish articles, explore technical topics, connect ideas, and organise knowledge through an AI-powered knowledge graph concept.",

    overview:
      "Bloom is a knowledge-sharing platform designed for developers. It provides a place to document technical knowledge, publish articles, explore different areas of software development, and build connections between ideas. Its central concept is transforming isolated articles into an organised and interconnected knowledge base.",

    problem:
      "Technical knowledge is often scattered across articles, documentation, bookmarks, and disconnected platforms. Traditional content feeds prioritise individual posts rather than helping developers build a structured, reusable body of knowledge.",

    goals: [
      "Create a dedicated knowledge-sharing environment for developers.",
      "Make publishing technical articles straightforward.",
      "Organise content into meaningful technical topics.",
      "Help users discover related knowledge.",
      "Introduce AI-assisted knowledge organisation.",
      "Build a structured platform that supports learning and documentation.",
    ],

    features: [
      {
        name: "Article Publishing",
        description:
          "A platform for creating and publishing technical articles, tutorials, and developer knowledge.",
      },
      {
        name: "Knowledge Graph",
        description:
          "An AI-organised knowledge graph concept designed to connect related articles, ideas, and technical subjects.",
      },
      {
        name: "Topic Discovery",
        description:
          "Organised technical categories covering frontend, backend, databases, DevOps, AI, mobile development, security, testing, architecture, and more.",
      },
      {
        name: "Explore",
        description:
          "A dedicated discovery area for browsing and finding developer content.",
      },
      {
        name: "Collections",
        description:
          "A dedicated area for organising related knowledge and content into collections.",
      },
      {
        name: "Developer Community",
        description:
          "Community-oriented navigation and developer profiles designed to support knowledge sharing.",
      },
      {
        name: "Developer Profiles",
        description:
          "A dedicated section for discovering developers and their contributions.",
      },
      {
        name: "Authentication",
        description:
          "A sign-in experience for accessing the platform and its user workspace.",
      },
      {
        name: "Documentation",
        description:
          "A dedicated resource section for platform documentation and guidance.",
      },
    ],

    process: [
      {
        step: "01",
        title: "Concept & Research",
        description:
          "Defined the product around a key idea: developers should be able to build a structured knowledge base instead of simply consuming another content feed.",
      },
      {
        step: "02",
        title: "Information Architecture",
        description:
          "Organised the platform around articles, topics, collections, developers, and community resources.",
      },
      {
        step: "03",
        title: "Knowledge Organisation",
        description:
          "Established technical topic categories to make content easier to browse and discover across different areas of software development.",
      },
      {
        step: "04",
        title: "Platform Design",
        description:
          "Designed a developer-focused interface with clear navigation and separate areas for content creation, exploration, and knowledge organisation.",
      },
      {
        step: "05",
        title: "Core Platform Development",
        description:
          "Built the platform experience around publishing, browsing, authentication, collections, and developer discovery.",
      },
      {
        step: "06",
        title: "AI Knowledge Concept",
        description:
          "Defined the knowledge graph experience as a central product differentiator, connecting related information rather than presenting content as isolated posts.",
      },
      {
        step: "07",
        title: "Testing & Refinement",
        description:
          "Reviewed the navigation structure, content discovery experience, and consistency between the platform's different sections.",
      },
    ],

    challenges: [
      {
        title: "Moving beyond a traditional content feed",
        problem:
          "A conventional article platform can become another endless stream of disconnected posts.",
        solution:
          "Built the product concept around structured topics, collections, and interconnected knowledge.",
      },
      {
        title: "Organising a broad technical ecosystem",
        problem:
          "Developer knowledge spans many disciplines, making content organisation challenging.",
        solution:
          "Introduced dedicated topic categories covering software engineering, infrastructure, tools, computer science, and career development.",
      },
      {
        title: "Making knowledge reusable",
        problem:
          "Finding an article once does not necessarily help users connect it with related concepts later.",
        solution:
          "Introduced an AI-organised knowledge graph concept to make relationships between information a core part of the experience.",
      },
      {
        title: "Balancing publishing and discovery",
        problem:
          "A platform needs to support both people creating content and people looking for useful information.",
        solution:
          "Separated article creation, exploration, collections, and developer discovery into dedicated platform areas.",
      },
    ],

    results: [
      "A developer-focused knowledge-sharing platform.",
      "Structured technical topic discovery.",
      "Article publishing and exploration experiences.",
      "Collections for organising related content.",
      "An AI-powered knowledge graph as the central product concept.",
    ],

    stack: {
      frontend: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "BlockNote",
        "XYFlow",
      ],
      backend: ["Next.js", "Better Auth", "UploadThing"],
      database: ["PostgreSQL", "Prisma"],
      infrastructure: ["Vercel"],
      tools: ["React Hook Form", "Zod", "Slugify"],
    },
  },

  {
    slug: "cleaningbud",
    name: "CleaningBud",
    tagline: "A cleaner home for a brighter you.",
    category: "Business Website",
    type: "Service Business",
    year: "2026",

    url: "https://cleaning-bud.vercel.app/",
    image: "/cleaningbud-home.png",

    description:
      "A modern website for a professional cleaning service, designed to help customers discover services, understand pricing, and request a cleaning quote with minimal friction.",

    overview:
      "CleaningBud is a home and window cleaning service operating across South East London and North Kent. The platform presents its services through a clear, customer-focused experience, helping visitors find the right cleaning solution and get started quickly.",

    problem:
      "Customers looking for cleaning services need to understand exactly what's included, how much it costs, and whether a provider is trustworthy. Without a structured online presence, discovering services and requesting quotes can become unnecessarily complicated.",

    goals: [
      "Build trust through a professional online presence.",
      "Make cleaning services easy to discover and compare.",
      "Communicate service details and starting prices clearly.",
      "Encourage visitors to request a quote or book a service.",
      "Create a responsive experience across devices.",
    ],

    features: [
      {
        name: "Service Discovery",
        description:
          "Dedicated service listings for regular home cleaning, deep cleaning, window cleaning, end-of-tenancy cleaning, and combined cleaning packages.",
      },
      {
        name: "Transparent Pricing",
        description:
          "Starting prices displayed alongside each service, helping customers understand costs before making an enquiry.",
      },
      {
        name: "Quote & Booking Calls to Action",
        description:
          "Prominent quote and booking entry points throughout the website to guide visitors towards conversion.",
      },
      {
        name: "Service Details",
        description:
          "Detailed descriptions of cleaning tasks included in each service, helping customers understand what they receive.",
      },
      {
        name: "Trust & Credibility",
        description:
          "Highlights professional credentials, insurance, DBS checks, eco-friendly products, and flexible scheduling.",
      },
      {
        name: "Service Area Coverage",
        description:
          "Dedicated coverage information for locations including Erith, Bexley, Bexleyheath, Dartford, Sidcup, Welling, and Bromley.",
      },
      {
        name: "Responsive Design",
        description:
          "A customer-facing layout designed to make service discovery and enquiries accessible across screen sizes.",
      },
    ],

    process: [
      {
        step: "01",
        title: "Discovery & Planning",
        description:
          "Identified the main customer journey: discovering cleaning services, understanding available options, checking prices, and requesting a quote.",
      },
      {
        step: "02",
        title: "Information Architecture",
        description:
          "Organised the website around the services customers are most likely to need, with clear navigation, dedicated service sections, and supporting company information.",
      },
      {
        step: "03",
        title: "UI/UX Design",
        description:
          "Designed a clean and approachable visual experience with clear content hierarchy, prominent calls to action, service imagery, and trust indicators.",
      },
      {
        step: "04",
        title: "Development",
        description:
          "Built the responsive website and structured its service information, pricing presentation, navigation, and customer enquiry entry points.",
      },
      {
        step: "05",
        title: "Testing & Refinement",
        description:
          "Reviewed the customer journey, page layouts, responsive behaviour, and clarity of service information.",
      },
    ],

    challenges: [
      {
        title: "Building customer trust",
        problem:
          "Cleaning services involve allowing someone into a customer's home, making credibility especially important.",
        solution:
          "Presented insurance, DBS checks, eco-friendly products, and flexible scheduling as visible trust signals.",
      },
      {
        title: "Presenting multiple services",
        problem:
          "Different cleaning services have different requirements, inclusions, and pricing structures.",
        solution:
          "Created dedicated service sections with descriptions, included tasks, and starting prices.",
      },
      {
        title: "Reducing conversion friction",
        problem:
          "Visitors should not have to search extensively to find out how to request a quote.",
        solution:
          "Placed clear quote and booking calls to action throughout the customer journey.",
      },
    ],

    results: [
      "A structured online presence for a cleaning service business.",
      "Clear presentation of five cleaning service options.",
      "Transparent starting prices and service inclusions.",
      "A more direct path from service discovery to enquiry.",
    ],

    stack: {
      frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet"],
      backend: ["Next.js", "Better Auth"],
      database: ["PostgreSQL", "Prisma"],
      infrastructure: ["Vercel"],
      tools: ["React Hook Form", "Zod"],
    },
  },
];
