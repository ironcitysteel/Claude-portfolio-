export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  company: string;
  year: string;
  tags: string[];
  coverColor: string;
  overview: string;
  problem: string;
  process: {
    title: string;
    description: string;
  }[];
  outcome: string;
  metrics: { label: string; value: string }[];
  role: string;
  duration: string;
  tools: string[];
  featured: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-onboarding",
    title: "Redesigning Onboarding for a Fintech App",
    subtitle: "Reducing drop-off by 40% through progressive disclosure",
    company: "Monzo",
    year: "2024",
    tags: ["Mobile", "Fintech", "Onboarding", "iOS"],
    coverColor: "#1a1a2e",
    overview:
      "Monzo's onboarding flow had a 62% drop-off rate at the identity verification step. I led a full redesign — from research to shipped product — that cut drop-off by 40% and improved CSAT scores.",
    problem:
      "New users were abandoning the app during identity verification because the process felt opaque, overly long, and untrustworthy. The existing UI gave no sense of progress and surfaced error states poorly, leaving users confused and frustrated.",
    process: [
      {
        title: "Discovery & Research",
        description:
          "Conducted 14 user interviews and analyzed 3 months of Mixpanel funnel data. Identified three primary drop-off triggers: unclear progress indicators, confusing document upload UI, and no real-time feedback on verification status.",
      },
      {
        title: "Competitive Analysis",
        description:
          "Audited 8 competitor onboarding flows (Revolut, N26, Wise, Starling) across friction points, trust signals, and time-to-complete. Documented 24 patterns to avoid and 12 to adopt.",
      },
      {
        title: "Ideation & Prototyping",
        description:
          "Ran 3 design sprints producing 5 distinct concepts. Used progressive disclosure to break the flow into smaller steps. Built high-fidelity prototypes in Figma and tested with 22 participants across two rounds.",
      },
      {
        title: "Delivery & Handoff",
        description:
          "Worked closely with two iOS engineers and a backend team to spec edge cases, define error states, and QA the implementation. Shipped in a phased rollout across 200k users.",
      },
    ],
    outcome:
      "The redesigned flow reduced onboarding drop-off by 40%, lifting successful account activations by 28%. Post-launch CSAT for the onboarding experience rose from 3.1 to 4.4 out of 5.",
    metrics: [
      { label: "Drop-off reduction", value: "40%" },
      { label: "Activation uplift", value: "28%" },
      { label: "CSAT improvement", value: "3.1 → 4.4" },
    ],
    role: "Lead UX Designer",
    duration: "4 months",
    tools: ["Figma", "Maze", "Mixpanel", "Notion"],
    featured: true,
  },
  {
    slug: "b2b-dashboard",
    title: "Enterprise Analytics Dashboard",
    subtitle: "Bringing clarity to complex data for operations teams",
    company: "Palantir",
    year: "2023",
    tags: ["Web", "B2B", "Data Viz", "Enterprise"],
    coverColor: "#0d1117",
    overview:
      "Operations analysts were spending 4+ hours daily manually compiling reports from three disconnected tools. I designed a unified dashboard that gave them a single source of truth and cut report time to under 30 minutes.",
    problem:
      "The existing toolchain was fragmented. Analysts juggled spreadsheets, an outdated BI tool, and a legacy CRM. Critical decisions were being made on stale or incomplete data, and the cognitive load was unsustainable.",
    process: [
      {
        title: "Stakeholder Mapping",
        description:
          "Interviewed 9 analysts, 4 team leads, and 2 VPs across operations and product. Mapped 3 user archetypes and defined success metrics aligned to business OKRs.",
      },
      {
        title: "Information Architecture",
        description:
          "Card sorted 60+ data points with 12 users to surface natural groupings. Created a IA that reduced navigation depth from 5 levels to 3 and eliminated 30% of redundant views.",
      },
      {
        title: "Design System Integration",
        description:
          "Built new dashboard components on top of the existing design system — extending it with chart primitives, data table patterns, and filter UIs. Documented all additions in a shared Figma library.",
      },
      {
        title: "Usability Testing",
        description:
          "Ran task-based usability tests measuring time-on-task, error rate, and confidence. Iterated through 4 rounds. Final round showed 91% task completion with zero critical errors.",
      },
    ],
    outcome:
      "Daily report compilation time dropped from 4 hours to 28 minutes. NPS among the operations team rose from 12 to 61 within 2 months of launch. The dashboard became the template for 3 subsequent product lines.",
    metrics: [
      { label: "Report time reduction", value: "87%" },
      { label: "NPS improvement", value: "12 → 61" },
      { label: "Task completion rate", value: "91%" },
    ],
    role: "Senior Product Designer",
    duration: "6 months",
    tools: ["Figma", "Storybook", "FullStory", "Miro"],
    featured: true,
  },
  {
    slug: "health-app-redesign",
    title: "Mental Health App — Design System Overhaul",
    subtitle: "Scaling a design system from 2 to 14 product teams",
    company: "Calm",
    year: "2023",
    tags: ["Design Systems", "Mobile", "Health", "Cross-platform"],
    coverColor: "#0f172a",
    overview:
      "Calm's design system had grown organically and was inconsistent across iOS, Android, and web. I led a 6-month overhaul that unified the system, reduced design-to-dev handoff time by 50%, and enabled 14 teams to ship consistently.",
    problem:
      "Rapid team growth resulted in 4 parallel component libraries with no single source of truth. Designers reinvented components constantly; engineers implemented UI logic inconsistently. The brand felt fragmented across platforms.",
    process: [
      {
        title: "Audit & Inventory",
        description:
          "Conducted a comprehensive audit of 800+ Figma components across all product areas. Categorized by usage frequency, platform parity, and compliance with brand guidelines. Found 340 duplicate or near-duplicate components.",
      },
      {
        title: "Token Architecture",
        description:
          "Designed a three-tier token system (primitives → semantics → component) synced via Token Studio to iOS, Android, and web via automated pipelines. This enabled single-source-of-truth theme changes.",
      },
      {
        title: "Component Library Rebuild",
        description:
          "Rebuilt the component library from scratch using atomic design principles. Created 180 base components with 12 documented variants each, interactive states, and accessibility annotations.",
      },
      {
        title: "Adoption & Documentation",
        description:
          "Wrote comprehensive usage guidelines, do/don't examples, and decision trees for complex components. Ran 6 onboarding workshops for new designers. Achieved 95% adoption across active product teams within 3 months.",
      },
    ],
    outcome:
      "Design-to-dev handoff time dropped by 50%. Brand consistency scores (measured via quarterly design audits) improved from 64% to 97%. The system is now used by 14 product teams across 3 platforms.",
    metrics: [
      { label: "Handoff time reduction", value: "50%" },
      { label: "Brand consistency", value: "64% → 97%" },
      { label: "Teams on system", value: "14" },
    ],
    role: "Design Systems Lead",
    duration: "6 months",
    tools: ["Figma", "Token Studio", "Storybook", "Zeroheight"],
    featured: true,
  },
  {
    slug: "ecommerce-checkout",
    title: "E-Commerce Checkout Optimization",
    subtitle: "A/B testing and UX research to lift conversion by 22%",
    company: "ASOS",
    year: "2022",
    tags: ["E-Commerce", "Web", "Conversion", "A/B Testing"],
    coverColor: "#18181b",
    overview:
      "ASOS's checkout had a persistent cart abandonment rate of 71%. Through rapid experimentation and targeted UX improvements, I led initiatives that lifted checkout conversion by 22% over 8 months.",
    problem:
      "High cart abandonment was costing millions in lost revenue. Exit surveys and session recordings pointed to confusion around delivery options, a poorly trusted guest checkout, and a painful payment form UX.",
    process: [
      {
        title: "Funnel Analysis",
        description:
          "Used Heap Analytics to map every micro-interaction across the 6-step checkout. Identified the delivery selection step as the single biggest drop point — 38% of abandonment happened there.",
      },
      {
        title: "Experimentation Roadmap",
        description:
          "Prioritized 14 hypotheses using an ICE framework (Impact, Confidence, Ease). Designed 8 A/B tests in collaboration with the growth team, balancing statistical rigor with speed of iteration.",
      },
      {
        title: "Iterative Testing",
        description:
          "Ran 8 sequential A/B tests over 6 months. Winning variants included: inline address validation, single-page guest checkout, visual delivery timeline UI, and a redesigned payment form with progressive field reveal.",
      },
    ],
    outcome:
      "Checkout conversion lifted by 22%. Guest checkout completion rose by 31%. The delivery step alone accounted for a 12% lift. Combined impact was estimated at £4.2M incremental annual revenue.",
    metrics: [
      { label: "Conversion lift", value: "22%" },
      { label: "Guest checkout uplift", value: "31%" },
      { label: "Revenue impact", value: "£4.2M" },
    ],
    role: "UX Designer",
    duration: "8 months",
    tools: ["Figma", "Heap", "Optimizely", "Hotjar"],
    featured: false,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => cs.featured);
}
