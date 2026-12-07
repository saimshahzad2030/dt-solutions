
export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  email: string;
  country: string;
  operatingHours: string;
  socials: {
    linkedin: string;
    github?: string;
    twitter?: string;
  };
}

export const companyData: CompanyInfo = {
  name: "DT Solutions",
  legalName: "DT SOLUTIONS (PRIVATE) LIMITED",
  tagline: "Engineering Digital Solutions for Business, Innovation & Growth",
  description:
    "DT Solutions is a technology and software engineering company delivering enterprise applications, digital payment infrastructure, intelligent automation, and scalable digital platforms for businesses, financial institutions, and organisations across diverse sectors.",
  email: "info@dtsolutions.pk",
  country: "PK",
  operatingHours: "Monday to Saturday (10:00 AM to 7:00 PM PKT)",
  socials: {
    linkedin: "https://www.linkedin.com/company/dtsolutionspk",
  },
};

export const focusAreas = [
  "Digital Transformation",
  "FinTech & Payment Infrastructure",
  "Enterprise Software & Solutions",
  "Intelligent Automation & Digital Platforms",
] as const;

export const coreValues = [
  {
    title: "Business-Centred Engineering",
    description:
      "We design technology around real business objectives, operational workflows, and user needs—turning complex requirements into practical, effective digital solutions.",
    icon: "Target",
  },
  {
    title: "Security-First Engineering",
    description:
      "We embed security, encryption, role-based access control, auditable activity trails, and disciplined release practices throughout the software development lifecycle.",
    icon: "ShieldCheck",
  },
  {
    title: "Scalable & Resilient Architecture",
    description:
      "We engineer reliable payment integrations, APIs, and enterprise applications designed to adapt to evolving workloads, business requirements, and growing user bases.",
    icon: "TrendingUp",
  },
  {
    title: "Long-Term Technology Partnership",
    description:
      "From discovery and architecture through implementation, deployment, and ongoing support, we collaborate with clients to deliver maintainable technology and sustainable business value.",
    icon: "Users2",
  },
];

export const processSteps = [
  {
    step: "01",
    phase: "Phase 01",
    title: "Discovery & Strategic Alignment",
    subtitle: "Business Requirements & Scope",
    description:
      "We understand business objectives, user needs, operational workflows, stakeholder responsibilities, integration dependencies, and security requirements before defining the solution scope.",
    deliverables: [
      "Business & Technical Requirements",
      "Solution Architecture Blueprint",
      "Integration & Security Assessment",
    ],
  },
  {
    step: "02",
    phase: "Phase 02",
    title: "Architecture & Solution Design",
    subtitle: "System Planning & Prototyping",
    description:
      "We establish scalable system architecture, data models, API contracts, integration strategies, user experiences, and measurable delivery milestones.",
    deliverables: [
      "Solution Architecture & Delivery Roadmap",
      "API & Database Specifications",
      "UI/UX Designs & Interactive Prototypes",
    ],
  },
  {
    step: "03",
    phase: "Phase 03",
    title: "Engineering & Quality Assurance",
    subtitle: "Develop, Integrate & Validate",
    description:
      "Our iterative engineering process combines structured development, automated testing, integration validation, security reviews, and continuous stakeholder feedback.",
    deliverables: [
      "Working Software & Milestone Demonstrations",
      "Automated, Integration & Security Testing",
      "Staging Validation & Quality Reports",
    ],
  },
  {
    step: "04",
    phase: "Phase 04",
    title: "Deployment & Continuous Improvement",
    subtitle: "Launch, Support & Scale",
    description:
      "We manage controlled deployments, technical documentation, knowledge transfer, monitoring, maintenance, and ongoing improvements to support reliable operation and future growth.",
    deliverables: [
      "Production Deployment & Release Management",
      "Technical Documentation & Team Enablement",
      "Monitoring, Maintenance & Continuous Optimisation",
    ],
  },
];
