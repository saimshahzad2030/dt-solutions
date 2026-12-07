export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  badge: string;
  image: string;
  targetAudience: string;
  capabilities: string[];
  deliverables: string[];
  outcomes: string[];
  features: string[];
  technologies: string[];
  faqs: { question: string; answer: string }[];
}


export const servicesData: ServiceItem[] = [
  {
    id: "vertical-1",
    slug: "government-digital-transformation",
    number: "01",
    title: "Digital Transformation & Revenue Platforms",
    shortDesc:
      "Digital revenue management, payment collection platforms, workflow digitisation, self-service applications, and integrated service delivery systems.",
    fullDesc:
      "DT Solutions designs and engineers digital platforms that modernise complex operational and revenue management processes. We replace manual workflows and fragmented systems with integrated applications, digital payment and collection modules, self-service portals, and centralised management platforms that improve efficiency, transparency, and operational visibility across organisations.",
    iconName: "Landmark",
    badge: "Digital Transformation",
    image: "/editech/public-sec.jpg",
    targetAudience:
      "Enterprises, financial organisations, service providers, utilities, institutions, and public authorities modernising revenue operations, payment collection, and digital service delivery.",
    capabilities: [
      "Digital revenue and fee collection platforms",
      "Business and service delivery applications",
      "Digital billing and payment management",
      "Customer and user self-service portals",
      "Revenue management and reporting systems",
    ],
    deliverables: [
      "Digital billing, fee, levy, and payment generation and collection modules",
      "Customer-facing web portals and mobile self-service applications",
      "System integration adapters and unified administrative consoles",
      "Revenue tracking, financial reporting, and reconciliation dashboards",
    ],
    outcomes: [
      "Reliable digital alternatives to manual and paper-based processes",
      "Improved user convenience through accessible online services",
      "Structured operational reporting and consolidated revenue visibility",
    ],
    features: [
      "Modular onboarding architecture supporting multiple business units and organisations",
      "Granular role-based access control (RBAC) for operational teams and auditors",
      "Tamper-evident audit trails and verifiable digital payment receipts",
      "Integration readiness with national payment rails and licensed payment gateways",
      "Accessible, mobile-responsive interfaces designed for diverse user audiences",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Docker"],
    faqs: [
      {
        question: "How does DT Solutions approach complex multi-department integrations?",
        answer:
          "We design modular integration layers with standardised API contracts so business units, departments, and partner organisations can connect in structured phases without disrupting existing operations.",
      },
      {
        question: "Can digital service platforms support both web and mobile access?",
        answer:
          "Yes. Our platforms can include responsive web portals and companion mobile applications, enabling users to access services, track requests, generate payment references, and complete transactions across devices.",
      },
    ],
  },
  {
    id: "vertical-2",
    slug: "fintech-payment-infrastructure",
    number: "02",
    title: "FinTech & Payment Infrastructure",
    shortDesc:
      "Payment gateway integrations, enterprise payment switches, Raast, 1LINK and 1BILL connectivity, banking and wallet integrations, and reconciliation systems.",
    fullDesc:
      "We engineer reliable payment infrastructure and financial integration layers for enterprises, financial institutions, FinTech companies, commercial platforms, and public-sector initiatives. Our work spans payment gateway integration, enterprise payment switch engineering, Raast, 1LINK and 1BILL connectivity, bank and digital wallet integrations, and automated settlement reconciliation.",
    iconName: "CreditCard",
    badge: "FinTech Infrastructure",
    image: "/editech/fintech.jpg",
    targetAudience:
      "Enterprises, financial institutions, payment aggregators, utilities, digital platforms, and organisations managing multi-channel payment acceptance and collections.",
    capabilities: [
      "Payment gateway integration",
      "Enterprise payment switch engineering",
      "Raast, 1LINK and 1BILL integration",
      "Digital payment collection",
      "Bank and wallet integrations",
      "Transaction reconciliation and settlement systems",
    ],
    deliverables: [
      "Payment gateway and multi-channel collection integration middleware",
      "Raast, 1LINK, 1BILL, commercial bank, and digital wallet connectors",
      "Encrypted callback verification, webhook processing, and idempotent transaction ledgers",
      "Automated transaction tracking, settlement matching, and finance reconciliation exports",
    ],
    outcomes: [
      "Unified multi-channel payment acceptance across banking and wallet rails",
      "Clear, auditable transaction ledgers that simplify financial reconciliation",
      "Structured separation between platform application logic and payment processing",
    ],
    features: [
      "Idempotent transaction processing to guard against duplicate postings",
      "Cryptographic callback and webhook signature verification",
      "Structured settlement matching and exception reporting for finance teams",
      "Support for over-the-counter, internet banking, mobile wallet, and QR collection flows",
      "PCI DSS readiness engineering and strict data minimisation practices",
    ],
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Raast / 1LINK / 1BILL", "REST APIs"],
    faqs: [
      {
        question: "Which national and commercial payment rails can DT Solutions integrate?",
        answer:
          "We engineer integrations for Raast, 1LINK, 1BILL, licensed payment gateways, commercial bank APIs, and digital wallets according to project licensing, technical requirements, and operational agreements.",
      },
      {
        question: "How is transaction reconciliation handled across multiple payment channels?",
        answer:
          "Our platforms maintain structured transaction ledgers that match payment callbacks against gateway settlement reports, surfacing discrepancies and exceptions clearly for finance and audit teams.",
      },
    ],
  },
  {
    id: "vertical-3",
    slug: "enterprise-software-solutions",
    number: "03",
    title: "Enterprise Software & Business Systems",
    shortDesc:
      "ERP and CRM systems, workflow automation, business intelligence dashboards, enterprise portals, and tailored software engineering.",
    fullDesc:
      "We build dependable software tailored to complex business and organisational operations. From ERP and CRM modules to workflow automation, business intelligence dashboards, and enterprise portals, our solutions consolidate fragmented systems, streamline processes, and strengthen operational visibility. We also apply targeted AI-assisted capabilities where they deliver practical value while preserving appropriate human oversight.",
    iconName: "Code2",
    badge: "Enterprise Solutions",
    image: "/editech/13.png",
    targetAudience:
      "Growing businesses, mid-market and large enterprises, logistics companies, professional services organisations, and multi-branch operations modernising internal systems.",
    capabilities: [
      "ERP and CRM systems",
      "Workflow and process automation",
      "Business intelligence dashboards",
      "Enterprise portals",
      "Custom software development",
    ],
    deliverables: [
      "Role-based ERP, CRM, approval, and operational management web applications",
      "Structured workflow and process automation pipelines with human oversight",
      "Executive business intelligence dashboards and operational reporting modules",
      "System deployment, technical documentation, and team onboarding",
    ],
    outcomes: [
      "Unified operational data replacing disconnected spreadsheets and email chains",
      "Clearer management visibility into business performance and operational bottlenecks",
      "Software shaped around real business processes rather than rigid workarounds",
    ],
    features: [
      "Role-based access control (RBAC) aligned with organisational responsibilities",
      "Auditable approval workflows and comprehensive change history logging",
      "Interactive BI reporting with filtering and structured CSV/PDF exports",
      "Workflow automation and intelligent document triage where appropriate",
      "Clean API interfaces for connecting existing accounting and operational tools",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL"],
    faqs: [
      {
        question: "Can DT Solutions integrate custom enterprise software with our existing ERP or accounting tools?",
        answer:
          "Yes. We design clean API middleware and data synchronisation adapters so new operational portals and BI dashboards work alongside your existing systems and business applications.",
      },
      {
        question: "Who retains ownership of custom-built software?",
        answer:
          "Intellectual property and source code ownership terms are clearly defined in each client agreement, with appropriate handover documentation provided according to the agreed delivery scope.",
      },
    ],
  },
  {
    id: "vertical-4",
    slug: "digital-platforms-applications",
    number: "04",
    title: "Digital Platforms & Applications",
    shortDesc:
      "Mobile and web application development, white-label platforms, customer engagement solutions, and loyalty and rewards applications.",
    fullDesc:
      "We architect and deliver modern digital products built for usability, scale, and brand consistency. Our capabilities cover mobile application development, enterprise web applications, white-label digital platforms, customer engagement ecosystems, and loyalty and rewards solutions that help organisations launch and evolve connected digital experiences.",
    iconName: "Smartphone",
    badge: "Digital Platforms",
    image: "/editech/digital.jpg",
    targetAudience:
      "Enterprises, financial organisations, consumer brands, startups, and service providers launching scalable mobile, web, and white-label digital products.",
    capabilities: [
      "Mobile application development",
      "Web application development",
      "White-label digital platforms",
      "Customer engagement platforms",
      "Loyalty and rewards solutions",
    ],
    deliverables: [
      "Cross-platform and native mobile applications with responsive companion web portals",
      "Configurable white-label platform architectures supporting multi-tenant branding",
      "Customer engagement, notification, and loyalty/rewards management modules",
      "Performance-optimised web applications and digital self-service journeys",
    ],
    outcomes: [
      "Consistent, intuitive user experiences across mobile and web touchpoints",
      "Faster time-to-market for multi-brand or partner-deployed white-label products",
      "Stronger digital adoption and sustained customer engagement",
    ],
    features: [
      "Modular front-end and API architecture designed for multi-channel reuse",
      "Clean responsive interfaces built for desktop, tablet, and mobile accessibility",
      "Structured onboarding, profile management, and transactional history views",
      "Configurable engagement rules, digital notifications, and rewards tracking",
      "Corporate web development and technical SEO engineering",
    ],
    technologies: ["React", "Next.js", "React Native / Flutter", "TypeScript", "Tailwind CSS", "Node.js"],
    faqs: [
      {
        question: "What is included in a white-label digital platform build?",
        answer:
          "We architect configurable multi-tenant platforms where branding, workflows, feature flags, and partner integrations can be tailored per deployment without duplicating the core codebase.",
      },
      {
        question: "Do you handle both mobile apps and the supporting backend APIs?",
        answer:
          "Yes. We deliver end-to-end digital platforms including mobile clients, web administration panels, backend APIs, database architecture, and third-party integrations.",
      },
    ],
  },
  {
    id: "vertical-5",
    slug: "technology-infrastructure-security",
    number: "05",
    title: "Technology Infrastructure & Security",
    shortDesc:
      "API development and integration, cloud infrastructure, cybersecurity implementation, PCI DSS readiness engineering, and system monitoring.",
    fullDesc:
      "Mission-critical enterprise, financial, and digital platforms demand resilient foundations. DT Solutions delivers API engineering, cloud infrastructure architecture, cybersecurity implementation, PCI DSS readiness and security engineering, and structured system monitoring and maintenance to help organisations build and operate dependable technology.",
    iconName: "ShieldCheck",
    badge: "Infrastructure & Security",
    image: "/editech/security.jpg",
    targetAudience:
      "Enterprise IT teams, FinTech operators, financial organisations, digital businesses, and institutions strengthening system resilience, API interoperability, and security posture.",
    capabilities: [
      "API development and integration",
      "Cloud infrastructure",
      "Cybersecurity implementation",
      "PCI DSS readiness and security engineering",
      "System monitoring and maintenance",
    ],
    deliverables: [
      "Secure REST/GraphQL API gateways, middleware adapters, and webhook pipelines",
      "Containerised cloud infrastructure, automated backup strategies, and disaster recovery plans",
      "Security hardening covering encryption, access controls, audit trails, and vulnerability remediation",
      "PCI DSS readiness engineering support and ongoing application monitoring and maintenance",
    ],
    outcomes: [
      "Dependable interoperability between internal databases, banking rails, and partner systems",
      "Stronger security posture built on defence-in-depth engineering practices",
      "Proactive observability and structured maintenance that reduce operational risk",
    ],
    features: [
      "Encryption in transit (TLS) and at rest alongside strict secrets management",
      "Granular role-based access control (RBAC) and immutable security audit trails",
      "PCI DSS readiness engineering without implying formal certification",
      "Containerised CI/CD pipelines, health monitoring, and structured incident response workflows",
      "Scheduled dependency patching, database tuning, and backup verification",
    ],
    technologies: ["Docker", "Cloud Infrastructure", "Nginx", "PostgreSQL", "Redis", "CI/CD Pipelines"],
    faqs: [
      {
        question: "What does PCI DSS readiness and security engineering involve?",
        answer:
          "We design and harden platform architectures in alignment with PCI DSS security engineering principles—including network segmentation, data minimisation, access controls, encryption, and audit logging—to support preparation for formal third-party assessment where required.",
      },
      {
        question: "Do you provide ongoing system monitoring and post-launch maintenance?",
        answer:
          "Yes. We offer structured maintenance engagements covering security updates, monitoring, backup verification, performance reviews, and iterative enhancements tailored to each client agreement.",
      },
    ],
  },
];
