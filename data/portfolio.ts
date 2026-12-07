
export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: "Digital Transformation" | "Payment Infrastructure" | "Enterprise Platforms";
  badge: string;
  client: string;
  isAnonymised?: boolean;
  coverage: string;
  timeline: string;
  status: "Active Delivery" | "In Progress" | "Deployed";
  featured: boolean;
  shortDesc: string;
  fullDesc: string;
  challenge: string;
  approach: string;
  outcome: string;
  highlights: { label: string; value: string }[];
  keyDeliverables: string[];
  plannedCapabilities?: string[];
  consortiumRoles?: {
    dtSolutions: string[];
    partnerName: string;
    partnerRoles: string[];
    verificationNote: string;
  };
  techStack: string[];
  image: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: "B-Pay-balochistan",
    slug: "B-Pay-balochistan",
    title: "B-Pay – Government of Balochistan",
    subtitle: "Digital Payments & Revenue Management Platform",
    category: "Digital Transformation",
    badge: "Flagship Initiative",
    client: "Government of Balochistan (in collaboration with PayFast)",
    isAnonymised: false,
    coverage: "Balochistan, Pakistan",
    timeline: "Active Delivery (Phased Rollout)",
    status: "Active Delivery",
    featured: true,
    shortDesc:
      "DT Solutions, in collaboration with PayFast, is delivering B-Pay, a digital payment platform designed to modernise the collection of provincial taxes, fees, levies, challans, and other payments across Balochistan.",
    fullDesc:
      "DT Solutions, in collaboration with PayFast, is delivering B-Pay, a digital payment platform designed to modernise provincial revenue collection and digital payment services across Balochistan. The platform provides a structured digital alternative to manual cash counters, connecting participating departments, user-facing digital channels, and regulated payment gateway processing within an integrated and auditable ecosystem.",
    challenge:
      "Traditional cash-based collection of taxes, fees, levies, and challans creates administrative overhead, physical queues, limited transaction visibility, and fragmented manual reconciliation across collection points.",
    approach:
      "B-Pay is architected with a clear separation between platform engineering and regulated payment processing. DT Solutions leads technology development, mobile application delivery, integrations, digital collection modules, administrative dashboards, and reconciliation capabilities, while PayFast provides payment gateway infrastructure, banking and payment channel connectivity, and gateway transaction processing.",
    outcome:
      "Establishes a scalable digital foundation for revenue collection, structured transaction tracking, and financial reporting as participating departments and payment services are onboarded through phased delivery.",
    highlights: [
      { label: "Engagement", value: "Digital Transformation" },
      { label: "Collaboration", value: "DT Solutions & PayFast" },
      { label: "Platform Focus", value: "Payments & Revenue" },
      { label: "Delivery Model", value: "Phased Rollout" },
    ],
    keyDeliverables: [
      "Core digital payment platform architecture and platform management",
      "User-facing mobile application for digital payments",
      "Digital tax, fee, levy, and challan collection modules",
      "Departmental integration interfaces",
      "Administrative dashboards and reporting",
      "Transaction tracking and reconciliation capabilities",
    ],
    plannedCapabilities: [
      "Phased onboarding of additional departments and fee categories",
      "Expanded self-service payment history and digital receipt capabilities",
      "Additional payment channel and reporting enhancements aligned with operational agreements",
    ],
    consortiumRoles: {
      dtSolutions: [
        "Technology development and platform management",
        "Citizen-facing mobile application",
        "Departmental integrations",
        "Digital tax and fee collection modules",
        "Administrative dashboards and reporting",
        "Transaction tracking and reconciliation capabilities",
      ],
      partnerName: "PayFast",
      partnerRoles: [
        "Payment gateway infrastructure",
        "Banking and payment channel connectivity",
        "Payment processing through supported channels",
        "Gateway transaction processing and related services",
      ],
      verificationNote:
        "Responsibilities reflect the current collaborative delivery framework and remain subject to formal consortium and operational agreements.",
    },
    techStack: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Mobile Application",
      "Payment Gateway APIs",
      "Docker",
    ],
    image: "/editech/b-pay-balochistan.jpg",
  },
  {
    id: "institutional-digitization",
    slug: "institutional-digitization",
    title: "Digital Workflow & E-Filing Management Platform",
    subtitle: "Workflow Digitisation & Process Modernisation",
    category: "Digital Transformation",
    badge: "Workflow Modernisation",
    client: "Anonymised Institutional Engagement (Confidential)",
    isAnonymised: true,
    coverage: "Multi-Department Operations",
    timeline: "Structured Delivery",
    status: "In Progress",
    featured: true,
    shortDesc:
      "Modernising complex administrative operations through structured e-filing, role-based approval workflows, and self-service application tracking.",
    fullDesc:
      "An anonymised digital transformation engagement focused on replacing paper-based file movement and application approvals with structured, auditable digital workflows. The platform provides role-based process management, application status visibility, and traceable activity records for authorised teams and applicants.",
    challenge:
      "Manual document tracking and physical file transfers across teams resulted in limited visibility into pending approvals, duplicated records, and operational delays.",
    approach:
      "Designed a modular web application with structured case intake, role-based access controls, digital status tracking, automated notifications, and verifiable audit trails throughout workflow stages.",
    outcome:
      "Delivered a structured workflow foundation that centralises case records, clarifies approval ownership, improves process visibility, and provides auditable activity histories.",
    highlights: [
      { label: "Engagement", value: "Anonymised" },
      { label: "Focus", value: "Workflow Digitisation" },
      { label: "Governance", value: "RBAC & Audit Trails" },
      { label: "Delivery", value: "Web Portal & Admin" },
    ],
    keyDeliverables: [
      "Digital e-filing and structured case tracking application",
      "Role-based management dashboards and operational oversight",
      "Application status tracking and notification workflows",
      "Revision history and administrative audit logs",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "REST APIs"],
    image: "/editech/institutional-digitization.jpg",
  },
  {
    id: "multi-bank-fintech-switch",
    slug: "multi-bank-fintech-switch",
    title: "Payment Gateway & Multi-Channel Integration Architecture",
    subtitle: "FinTech Middleware & Settlement Reconciliation",
    category: "Payment Infrastructure",
    badge: "Payment Infrastructure",
    client: "Anonymised Commercial FinTech Engagement (Confidential)",
    isAnonymised: true,
    coverage: "Multi-Channel Payment Rails",
    timeline: "Deployed",
    status: "Deployed",
    featured: false,
    shortDesc:
      "Payment integration middleware unifying commercial gateways, banking APIs, and wallet channels with cryptographic callback verification and reconciliation.",
    fullDesc:
      "An anonymised payment engineering engagement delivering a unified integration layer connecting commercial applications with supported payment gateways, banking channels, and digital wallets, alongside automated callback verification and settlement matching.",
    challenge:
      "Maintaining separate point-to-point integrations across multiple payment providers introduced inconsistent webhook handling, reconciliation mismatches, and fragile error recovery.",
    approach:
      "Architected a unified payment abstraction API with idempotent transaction handling, cryptographic callback signature verification, structured retry queues, and standardised settlement reconciliation outputs.",
    outcome:
      "Simplified multi-channel payment operations through a unified integration interface, strengthened callback integrity checks, and provided finance teams with structured reconciliation reports.",
    highlights: [
      { label: "Engagement", value: "Anonymised" },
      { label: "Focus", value: "Payment Middleware" },
      { label: "Integrity", value: "Idempotent & Verified" },
      { label: "Output", value: "Settlement Reconciliation" },
    ],
    keyDeliverables: [
      "Unified payment integration abstraction API",
      "Cryptographic webhook and callback verification pipeline",
      "Idempotent transaction ledger preventing duplicate postings",
      "Structured settlement matching and reconciliation exports",
    ],
    techStack: ["Node.js", "TypeScript", "Redis", "PostgreSQL", "Docker"],
    image: "/editech/multi-bank-fintech-switch.jpg",
  },
  {
    id: "enterprise-operations-portal",
    slug: "enterprise-operations-portal",
    title: "Enterprise Operations & Business Intelligence Portal",
    subtitle: "Unified Management Console & Executive Reporting",
    category: "Enterprise Platforms",
    badge: "Enterprise Platforms",
    client: "Anonymised Enterprise Client (Confidential)",
    isAnonymised: true,
    coverage: "Multi-Branch Business Operations",
    timeline: "Deployed",
    status: "Deployed",
    featured: false,
    shortDesc:
      "Centralised enterprise portal and BI dashboard consolidating operational workflows, approvals, and branch reporting into a unified web platform.",
    fullDesc:
      "An anonymised enterprise software engagement replacing disconnected regional spreadsheets and manual reporting with a unified web portal combining operational data capture, role-based approvals, and executive business intelligence.",
    challenge:
      "Operational leadership relied on manually consolidated branch spreadsheets, delaying visibility into operational exceptions, inventory status, and business performance.",
    approach:
      "Engineered a role-segmented enterprise web portal backed by relational data models, scheduled synchronisation pipelines, interactive KPI views, and structured CSV/PDF reporting.",
    outcome:
      "Provided branch managers and executive leadership with a unified operational view, structured approval workflows, and consistent periodic reporting.",
    highlights: [
      { label: "Engagement", value: "Anonymised" },
      { label: "Focus", value: "Enterprise ERP & BI" },
      { label: "Access", value: "Multi-Branch RBAC" },
      { label: "Reporting", value: "Dashboards & Exports" },
    ],
    keyDeliverables: [
      "Role-based enterprise operations and approval portal",
      "Executive BI dashboard with branch-level drill-down views",
      "Automated data aggregation and exception highlighting",
      "Structured Excel, CSV, and PDF management report exports",
    ],
    techStack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    image: "/editech/enterprise-operations-portal.jpg",
  },
  {
    id: "ai-intake-automation",
    slug: "ai-intake-automation",
    title: "Intelligent Intake & Workflow Automation",
    subtitle: "Business Process Automation & Document Routing",
    category: "Enterprise Platforms",
    badge: "Process Automation",
    client: "Anonymised Professional Services Engagement (Confidential)",
    isAnonymised: true,
    coverage: "Internal Operations & CRM",
    timeline: "Deployed",
    status: "Deployed",
    featured: false,
    shortDesc:
      "Automated client intake, document classification, and internal routing pipeline with human-in-the-loop review and CRM integration.",
    fullDesc:
      "An anonymised enterprise automation engagement focused on converting unstructured client requests and supporting documents into categorised internal tickets, with human review checkpoints before downstream CRM updates.",
    challenge:
      "Operations teams manually sorted incoming emails, forms, and attachments across shared inboxes, leading to inconsistent categorisation and slow handoffs between teams.",
    approach:
      "Implemented a structured intake and workflow routing pipeline combining deterministic validation rules, document extraction, internal team alerts, and a human review interface for ambiguous cases.",
    outcome:
      "Standardised inbound request handling, improved routing consistency across teams, and preserved clear human oversight over client communications.",
    highlights: [
      { label: "Engagement", value: "Anonymised" },
      { label: "Focus", value: "Workflow Automation" },
      { label: "Governance", value: "Human-in-the-Loop" },
      { label: "Integration", value: "CRM & Notifications" },
    ],
    keyDeliverables: [
      "Structured inbound document parsing and routing workflow",
      "CRM and internal workspace notification integrations",
      "Human review dashboard for exception handling and approval",
      "Audit trail of intake categorisation and assignment actions",
    ],
    techStack: ["Python", "Node.js", "PostgreSQL", "Next.js", "REST APIs"],
    image: "/editech/ai-intake-automation.jpg",
  },
];

export const portfolioCategories = [
  "All",
  "Digital Transformation",
  "Payment Infrastructure",
  "Enterprise Platforms",
];
