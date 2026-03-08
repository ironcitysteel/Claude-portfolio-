import Link from "next/link";

export const metadata = {
  title: "About — Jane Doe",
  description: "UX Designer with 6 years of experience in fintech, enterprise, and consumer products.",
};

const skills = [
  "User Research",
  "Usability Testing",
  "Interaction Design",
  "Prototyping",
  "Information Architecture",
  "Design Systems",
  "A/B Testing",
  "Data Analysis",
  "Workshop Facilitation",
  "Accessibility (WCAG)",
];

const tools = [
  "Figma",
  "Framer",
  "Maze",
  "FullStory",
  "Mixpanel",
  "Hotjar",
  "Miro",
  "Notion",
  "Storybook",
  "Zeroheight",
  "Token Studio",
  "Optimizely",
];

const experience = [
  {
    role: "Senior Product Designer",
    company: "Palantir",
    period: "2023 — Present",
    description:
      "Leading design for enterprise analytics products. Managing a design system used across 8 product teams. Embedded in cross-functional squads with PMs and engineers.",
  },
  {
    role: "UX Designer",
    company: "Calm",
    period: "2022 — 2023",
    description:
      "Led a 6-month design system overhaul unifying iOS, Android, and web. Designed new onboarding flows and content discovery features.",
  },
  {
    role: "UX Designer",
    company: "Monzo",
    period: "2020 — 2022",
    description:
      "Worked on the core banking app — onboarding, payments, and account management. Shipped improvements that lifted activation by 28% and NPS by 14 points.",
  },
  {
    role: "Junior UX Designer",
    company: "ASOS",
    period: "2018 — 2020",
    description:
      "Focused on checkout and conversion rate optimisation. Ran A/B tests, conducted usability research, and contributed to the product design system.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 px-5 sm:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-start">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#e8ff47] mb-5 font-medium">
            About
          </p>
          <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-[#f5f5f5] leading-tight mb-8">
            Hi, I&apos;m Jane.
          </h1>

          {/* Avatar placeholder */}
          <div className="w-full sm:w-72 h-72 bg-[#111] border border-[#1e1e1e] mb-8 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#1e1e1e] mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl text-[#555]">JD</span>
              </div>
              <p className="text-xs text-[#444]">Photo coming soon</p>
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-0 lg:pt-16">
          <p className="text-[#c0c0c0] text-lg leading-relaxed">
            I&apos;m a product designer with 6 years of experience designing
            digital products that serve millions of users. I&apos;ve worked at
            companies ranging from early-stage startups to publicly listed
            companies.
          </p>
          <p className="text-[#888] text-base leading-relaxed">
            My approach is research-led and outcome-focused. I care deeply about
            understanding real user problems before jumping to solutions, and I
            measure success through meaningful metrics — not just aesthetics.
          </p>
          <p className="text-[#888] text-base leading-relaxed">
            Outside of work, I speak at UX conferences, mentor junior designers,
            and write about product design on Substack.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="mailto:hello@janedoe.com"
              className="inline-flex items-center gap-3 bg-[#e8ff47] text-[#080808] text-sm font-semibold px-6 py-3 hover:bg-white transition-colors duration-200"
            >
              Get in touch →
            </a>
            <a
              href="/jane-doe-cv.pdf"
              className="inline-flex items-center gap-3 border border-[#2a2a2a] text-[#888] text-sm font-medium px-6 py-3 hover:border-[#555] hover:text-[#f5f5f5] transition-colors duration-200"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>

      {/* Experience */}
      <section className="mb-20">
        <h2 className="text-xs tracking-[0.2em] uppercase text-[#555] mb-10 font-medium border-b border-[#1e1e1e] pb-4">
          Experience
        </h2>
        <div className="space-y-0">
          {experience.map((exp, i) => (
            <div
              key={i}
              className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-4 sm:gap-10 py-8 border-b border-[#1e1e1e] last:border-b-0"
            >
              <div>
                <p className="text-sm font-semibold text-[#f5f5f5]">
                  {exp.company}
                </p>
                <p className="text-xs text-[#555] mt-0.5">{exp.period}</p>
              </div>
              <div>
                <p className="text-sm font-bold text-[#888] mb-2">{exp.role}</p>
                <p className="text-sm text-[#666] leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mb-20">
        <section>
          <h2 className="text-xs tracking-[0.2em] uppercase text-[#555] mb-8 font-medium border-b border-[#1e1e1e] pb-4">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="text-xs text-[#888] border border-[#222] px-3 py-1.5"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs tracking-[0.2em] uppercase text-[#555] mb-8 font-medium border-b border-[#1e1e1e] pb-4">
            Tools
          </h2>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="text-xs text-[#888] border border-[#222] px-3 py-1.5"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* CTA */}
      <div className="border border-[#1e1e1e] p-10 sm:p-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#f5f5f5] mb-2">
            Want to see my work?
          </h2>
          <p className="text-[#888] text-sm">
            Browse case studies with full process documentation.
          </p>
        </div>
        <Link
          href="/work"
          className="shrink-0 inline-flex items-center gap-3 bg-[#e8ff47] text-[#080808] text-sm font-semibold px-7 py-3.5 hover:bg-white transition-colors duration-200 whitespace-nowrap"
        >
          View case studies →
        </Link>
      </div>
    </div>
  );
}
