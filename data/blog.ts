
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category:
  | "Digital Transformation"
  | "FinTech & Payments"
  | "Enterprise Software"
  | "Digital Platforms"
  | "Security & Engineering";
  readTime: string;
  publishDate: string;
  isoDate: string;
  author: {
    name: string;
    role: string;
  };
  featured: boolean;
  content: string[];
  takeaways: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    slug: "when-an-enterprise-actually-needs-custom-software",
    title: "When Does a Business Actually Need Custom Software?",
    excerpt:
      "A practical framework for evaluating whether a growing business needs purpose-built software, deeper integrations, or a better-designed operational workflow.",
    category: "Enterprise Software",
    readTime: "6 min read",
    publishDate: "October 2026",
    isoDate: "2026-10-15",
    author: {
      name: "DT Solutions Engineering",
      role: "Enterprise Architecture",
    },
    featured: true,
    content: [
      "Growing businesses frequently reach a point where off-the-shelf software becomes too rigid for their operational requirements or too fragmented across departments. Commissioning custom software without identifying the underlying constraint, however, can introduce unnecessary complexity and cost.",
      "We evaluate the decision to build custom software around three practical criteria: business workflow differentiation, cross-system integration requirements, and data governance or compliance boundaries.",
      "When a business relies on complex approval chains, specialised operational rules, or unified reporting across ERP, CRM, and financial systems that commercial tools cannot accommodate cleanly, purpose-built software can provide greater operational control and flexibility.",
      "Conversely, where core needs involve standard communication, task tracking, or common business processes, adopting existing tools may be the stronger first step. Mapping workflows before writing code ensures custom platforms eliminate friction rather than digitising existing bottlenecks.",
    ],
    takeaways: [
      "Custom software is valuable when unique workflows or integration requirements exceed the capabilities of existing tools.",
      "Consolidating disconnected spreadsheets and business applications improves data consistency and management visibility.",
      "Map operational processes and governance requirements before committing to a software architecture.",
    ],
  },
  {
    id: "post-2",
    slug: "digital-payment-rails-modernising-revenue-collection",
    title: "Modernising Revenue Collection Through Digital Payment Infrastructure",
    excerpt:
      "How integrated digital challans, payment gateways, Raast, 1LINK, and 1BILL connectivity can improve payment accessibility, reconciliation, and financial visibility.",
    category: "FinTech & Payments",
    readTime: "5 min read",
    publishDate: "October 2026",
    isoDate: "2026-10-02",
    author: {
      name: "DT Solutions Engineering",
      role: "Payment Infrastructure",
    },
    featured: false,
    content: [
      "Manual cash-based collection of taxes, fees, levies, and service charges places an administrative burden on organisations and their customers. Paper receipts and disconnected collection channels require manual reconciliation, creating reporting delays and limited financial visibility.",
      "Digital payment transformation replaces physical collection dependencies with structured digital challan generation and multi-channel payment connectivity. Integrating business or departmental billing systems with supported payment rails and licensed gateway infrastructure enables payments through digital banking, wallets, and other supported channels.",
      "The administrative layer is equally important. Transaction dashboards, auditable activity records, and automated settlement reconciliation allow finance teams to monitor collections, identify discrepancies, and maintain accountability across payment workflows.",
      "Successful implementations separate application and billing logic from regulated payment processing, allowing organisations to evolve their customer-facing services without unnecessarily coupling them to individual payment providers.",
    ],
    takeaways: [
      "Digital challans and multi-channel payment connectivity reduce dependence on manual collection processes.",
      "Separating application logic from payment gateway processing supports more maintainable integrations.",
      "Automated transaction tracking and reconciliation provide finance teams with structured financial visibility.",
    ],
  },
  {
    id: "post-3",
    slug: "dashboards-that-owners-actually-keep-checking",
    title: "Designing Executive BI Dashboards That Leadership Actually Uses",
    excerpt:
      "The difference between decorative reporting interfaces and operational intelligence dashboards that support timely business decisions.",
    category: "Digital Platforms",
    readTime: "4 min read",
    publishDate: "September 2026",
    isoDate: "2026-09-18",
    author: {
      name: "DT Solutions Engineering",
      role: "Data & BI Systems",
    },
    featured: false,
    content: [
      "Many business intelligence dashboards look impressive during initial demonstrations but lose adoption because they surface vanity charts rather than actionable operational indicators.",
      "Effective executive dashboards focus on concise, decision-critical information: revenue performance, pending approvals, reconciliation exceptions, operational throughput, customer activity, and system health.",
      "Every visual indicator should connect to a clear business review, decision, or action. Role-based access controls ensure stakeholders see the information relevant to their responsibilities without unnecessary complexity.",
      "Reliable dashboards also depend on consistent data definitions, well-designed aggregation pipelines, and clear refresh expectations. Visual polish cannot compensate for inaccurate or stale underlying information.",
    ],
    takeaways: [
      "Focus executive dashboards on a concise set of actionable operational and financial indicators.",
      "Surface exceptions and bottlenecks early so teams can respond before they become larger problems.",
      "Combine appropriate role-based access with consistent data definitions and reliable reporting pipelines.",
    ],
  },
  {
    id: "post-4",
    slug: "ai-for-operations-teams-where-it-helps-and-where-it-doesnt",
    title: "Practical Workflow Automation: Where Intelligent Tools Fit",
    excerpt:
      "An engineering perspective on applying intelligent automation to document intake, classification, and routing while preserving deterministic controls and human oversight.",
    category: "Enterprise Software",
    readTime: "6 min read",
    publishDate: "September 2026",
    isoDate: "2026-09-05",
    author: {
      name: "DT Solutions Engineering",
      role: "Workflow & Systems Engineering",
    },
    featured: false,
    content: [
      "In enterprise and financial environments, predictability, accountability, and auditability remain essential. Automation should support operational discipline rather than introduce opaque behaviour into important business processes.",
      "Structured automation delivers practical value in high-volume administrative activities such as intake validation, document classification, internal routing, status notifications, and preparing structured information for human review.",
      "Core financial calculations, transaction ledgers, and formal approvals should remain governed by deterministic rules and explicit authorisation. Combining reliable backend logic with targeted intelligent automation reduces repetitive work while preserving accountability.",
      "A successful implementation also needs exception handling, clear ownership, and measurable performance criteria. Automation should be evaluated by whether it improves accuracy, throughput, and user experience—not simply by whether AI is involved.",
    ],
    takeaways: [
      "Keep financial calculations, transaction ledgers, and formal approvals deterministic and auditable.",
      "Apply automation to repetitive intake, classification, routing, and administrative processes.",
      "Maintain human review and clear exception handling wherever financial or operational accountability matters.",
    ],
  },
  {
    id: "post-5",
    slug: "security-engineering-foundations-for-digital-platforms",
    title: "Security Engineering Foundations for Payment & Enterprise Platforms",
    excerpt:
      "Key architectural practices—including encryption, access control, audit trails, secure APIs, and PCI DSS readiness—for dependable digital platforms.",
    category: "Security & Engineering",
    readTime: "5 min read",
    publishDate: "August 2026",
    isoDate: "2026-08-22",
    author: {
      name: "DT Solutions Engineering",
      role: "Infrastructure & Security",
    },
    featured: false,
    content: [
      "Platforms serving businesses, financial institutions, and large organisations must treat security as a foundational architectural concern rather than a post-launch checklist.",
      "Security engineering includes encryption for data in transit and at rest, granular role-based access control, cryptographic verification for API and webhook callbacks, and tamper-evident audit trails for administrative and transactional actions.",
      "For organisations operating payment workflows, PCI DSS readiness engineering includes minimising sensitive data exposure, appropriate network segmentation, disciplined secrets management, proactive monitoring, and tested disaster recovery procedures. These controls support preparation for formal assessment but do not independently establish compliance.",
      "Security is also an ongoing operational responsibility. Regular dependency reviews, controlled releases, incident response procedures, and continuous verification help platforms remain resilient as integrations and business requirements evolve.",
    ],
    takeaways: [
      "Embed encryption, access control, and auditable activity logging into platform architecture from the outset.",
      "Protect payment and third-party API boundaries with appropriate signature verification and idempotent processing.",
      "Integrate security reviews, monitoring, and disaster recovery into ongoing engineering and deployment practices.",
    ],
  },
];

export const blogCategories = [
  "All",
  "Digital Transformation",
  "FinTech & Payments",
  "Enterprise Software",
  "Digital Platforms",
  "Security & Engineering",
];
