export interface DeliveryCapability {
  id: string;
  title: string;
  category: string;
  description: string;
}


export const deliveryCapabilities: DeliveryCapability[] = [
  {
    id: "cap-1",
    title: "Digital Transformation & Business Platforms",
    category: "Digital Transformation",
    description:
      "End-to-end digital service platforms, revenue management, payment collection, workflow digitisation, and integrated reporting solutions designed to modernise complex operations across organisations.",
  },
  {
    id: "cap-2",
    title: "FinTech & Payment Infrastructure",
    category: "Payments",
    description:
      "Payment gateway connectivity, enterprise payment switches, Raast, 1LINK, and 1BILL integrations, banking and wallet connectivity, and structured settlement and reconciliation systems.",
  },
  {
    id: "cap-3",
    title: "Enterprise Software & Digital Products",
    category: "Enterprise",
    description:
      "Custom ERP/CRM applications, executive BI dashboards, business process automation, enterprise portals, and scalable web and mobile platforms tailored to operational needs.",
  },
  {
    id: "cap-4",
    title: "Security & Infrastructure Engineering",
    category: "Security",
    description:
      "Encryption, role-based access control, auditable transaction logging, PCI DSS readiness engineering, resilient cloud infrastructure, API security, and ongoing system monitoring.",
  },
];

export const engineeringPerspective = {
  eyebrow: "ENGINEERING ETHOS",
  heading: "Built for Operational Reliability & Long-Term Growth",
  statement:
    "Enterprise applications, financial infrastructure, and mission-critical digital platforms leave no room for guesswork. Our engineering practice prioritises clear requirements, secure integration boundaries, auditable workflows, and maintainable architectures that help businesses and organisations operate, adapt, and scale with confidence.",
  attributionTitle: "DT Solutions Engineering Practice",
  attributionSubtitle:
    "Enterprise Software, FinTech Infrastructure, Digital Platforms & Security Engineering",
};

