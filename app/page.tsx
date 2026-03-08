import Link from "next/link";
import { getFeaturedCaseStudies } from "@/lib/caseStudies";
import CaseStudyCard from "@/components/CaseStudyCard";

export default function HomePage() {
  const featured = getFeaturedCaseStudies();

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="max-w-4xl">
          <p className="text-xs tracking-[0.2em] uppercase text-[#e8ff47] mb-6 font-medium">
            UX Designer · London, UK
          </p>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight text-[#f5f5f5] mb-8">
            Designing
            <br />
            products
            <br />
            <span className="text-[#888]">people love.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#888] max-w-xl leading-relaxed mb-12">
            I&apos;m Jane — a product designer with 6 years of experience
            turning complex problems into clear, intuitive experiences for
            fintech, enterprise, and consumer platforms.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-3 bg-[#e8ff47] text-[#080808] text-sm font-semibold px-7 py-3.5 hover:bg-white transition-colors duration-200"
            >
              View all work
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 border border-[#2a2a2a] text-[#888] text-sm font-medium px-7 py-3.5 hover:border-[#555] hover:text-[#f5f5f5] transition-colors duration-200"
            >
              About me
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-[#1e1e1e] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              { value: "6+", label: "Years experience" },
              { value: "30+", label: "Products shipped" },
              { value: "4", label: "Industries" },
              { value: "3", label: "Design systems built" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl sm:text-4xl font-black text-[#e8ff47]">
                  {stat.value}
                </p>
                <p className="text-xs text-[#555] mt-1 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="pt-20 pb-4 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-xs tracking-[0.2em] uppercase text-[#555] font-medium">
            Selected Work
          </h2>
          <Link
            href="/work"
            className="text-xs tracking-wide text-[#888] hover:text-[#f5f5f5] transition-colors duration-200"
          >
            All case studies →
          </Link>
        </div>

        <div className="flex flex-col gap-px border border-[#1e1e1e]">
          {featured.map((cs, i) => (
            <CaseStudyCard key={cs.slug} caseStudy={cs} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="border border-[#1e1e1e] p-10 sm:p-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f5f5f5] mb-3">
              Let&apos;s work together
            </h2>
            <p className="text-[#888] text-base max-w-md">
              Open to full-time roles and select freelance projects. Always
              happy to talk UX.
            </p>
          </div>
          <a
            href="mailto:hello@janedoe.com"
            className="shrink-0 inline-flex items-center gap-3 bg-[#e8ff47] text-[#080808] text-sm font-semibold px-7 py-3.5 hover:bg-white transition-colors duration-200 whitespace-nowrap"
          >
            Get in touch
            <span aria-hidden>→</span>
          </a>
        </div>
      </section>
    </>
  );
}
