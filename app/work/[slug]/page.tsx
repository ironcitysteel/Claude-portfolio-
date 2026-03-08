import { notFound } from "next/navigation";
import Link from "next/link";
import { getCaseStudy, caseStudies } from "@/lib/caseStudies";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Jane Doe`,
    description: cs.overview,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <article className="pt-32 pb-20">
      {/* Back link */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-12">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-[#555] hover:text-[#888] transition-colors duration-200"
        >
          ← All work
        </Link>
      </div>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-16">
        <div className="flex flex-wrap gap-2 mb-6">
          {cs.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-widest uppercase text-[#555] border border-[#222] px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#f5f5f5] leading-tight mb-6 max-w-4xl">
          {cs.title}
        </h1>
        <p className="text-xl text-[#888] max-w-2xl leading-relaxed">
          {cs.subtitle}
        </p>
      </div>

      {/* Cover banner */}
      <div
        className="w-full h-52 sm:h-80 lg:h-96 mb-16"
        style={{ backgroundColor: cs.coverColor }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-full flex items-end pb-10">
          <div className="flex flex-wrap gap-8 sm:gap-16">
            <div>
              <p className="text-xs tracking-widest uppercase text-white/40 mb-1">
                Company
              </p>
              <p className="text-white font-semibold">{cs.company}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-white/40 mb-1">
                Year
              </p>
              <p className="text-white font-semibold">{cs.year}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-white/40 mb-1">
                Role
              </p>
              <p className="text-white font-semibold">{cs.role}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-white/40 mb-1">
                Duration
              </p>
              <p className="text-white font-semibold">{cs.duration}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16 lg:gap-20 items-start">
          {/* Main content */}
          <div className="space-y-16">
            {/* Overview */}
            <section>
              <h2 className="text-xs tracking-[0.2em] uppercase text-[#e8ff47] mb-5 font-medium">
                Overview
              </h2>
              <p className="text-[#c0c0c0] text-lg leading-relaxed">
                {cs.overview}
              </p>
            </section>

            {/* Problem */}
            <section>
              <h2 className="text-xs tracking-[0.2em] uppercase text-[#e8ff47] mb-5 font-medium">
                The Problem
              </h2>
              <p className="text-[#c0c0c0] text-base leading-relaxed">
                {cs.problem}
              </p>
            </section>

            {/* Process */}
            <section>
              <h2 className="text-xs tracking-[0.2em] uppercase text-[#e8ff47] mb-8 font-medium">
                Process
              </h2>
              <div className="space-y-0 border-l border-[#1e1e1e]">
                {cs.process.map((step, i) => (
                  <div key={i} className="relative pl-8 pb-10 last:pb-0">
                    {/* Dot */}
                    <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-[#1e1e1e] border-2 border-[#333]" />
                    <p className="text-xs tracking-widest uppercase text-[#444] mb-2">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-base font-bold text-[#f5f5f5] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[#888] text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Outcome */}
            <section>
              <h2 className="text-xs tracking-[0.2em] uppercase text-[#e8ff47] mb-5 font-medium">
                Outcome
              </h2>
              <p className="text-[#c0c0c0] text-base leading-relaxed">
                {cs.outcome}
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-24">
            {/* Metrics */}
            <div className="border border-[#1e1e1e] p-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#555] mb-6 font-medium">
                Key Results
              </p>
              <div className="space-y-5">
                {cs.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-2xl sm:text-3xl font-black text-[#e8ff47]">
                      {m.value}
                    </p>
                    <p className="text-xs text-[#555] mt-0.5 uppercase tracking-wider">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="border border-[#1e1e1e] p-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#555] mb-4 font-medium">
                Tools Used
              </p>
              <div className="flex flex-wrap gap-2">
                {cs.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs text-[#888] border border-[#222] px-2.5 py-1"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Role details */}
            <div className="border border-[#1e1e1e] p-6 space-y-4">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#555] mb-1">
                  Role
                </p>
                <p className="text-sm text-[#888]">{cs.role}</p>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#555] mb-1">
                  Duration
                </p>
                <p className="text-sm text-[#888]">{cs.duration}</p>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#555] mb-1">
                  Company
                </p>
                <p className="text-sm text-[#888]">{cs.company}</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Next case study */}
        <div className="mt-20 pt-10 border-t border-[#1e1e1e]">
          <p className="text-xs tracking-[0.2em] uppercase text-[#555] mb-6">
            More work
          </p>
          <Link
            href="/work"
            className="inline-flex items-center gap-3 text-lg font-bold text-[#f5f5f5] hover:text-[#e8ff47] transition-colors duration-200"
          >
            View all case studies →
          </Link>
        </div>
      </div>
    </article>
  );
}
