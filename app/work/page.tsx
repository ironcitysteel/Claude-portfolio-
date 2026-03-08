import { caseStudies } from "@/lib/caseStudies";
import CaseStudyCard from "@/components/CaseStudyCard";

export const metadata = {
  title: "Work — Jane Doe",
  description: "UX design case studies in fintech, enterprise, and consumer products.",
};

export default function WorkPage() {
  return (
    <div className="pt-32 pb-20 px-5 sm:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-16 max-w-2xl">
        <p className="text-xs tracking-[0.2em] uppercase text-[#e8ff47] mb-4 font-medium">
          Case Studies
        </p>
        <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-[#f5f5f5] leading-tight mb-6">
          Selected Work
        </h1>
        <p className="text-base text-[#888] leading-relaxed">
          A collection of UX case studies spanning fintech, enterprise software,
          design systems, and e-commerce. Each one documents the problem, process,
          and measured outcomes.
        </p>
      </div>

      {/* Filter tags */}
      <div className="flex flex-wrap gap-2 mb-10">
        {["All", "Mobile", "Web", "Design Systems", "Fintech", "Enterprise", "E-Commerce"].map(
          (tag) => (
            <span
              key={tag}
              className={`text-xs tracking-wider uppercase px-3 py-1.5 border transition-colors duration-150 cursor-default ${
                tag === "All"
                  ? "border-[#e8ff47] text-[#e8ff47]"
                  : "border-[#222] text-[#555] hover:border-[#444] hover:text-[#888]"
              }`}
            >
              {tag}
            </span>
          )
        )}
      </div>

      {/* Case studies list */}
      <div className="flex flex-col border border-[#1e1e1e]">
        {caseStudies.map((cs, i) => (
          <CaseStudyCard key={cs.slug} caseStudy={cs} index={i} />
        ))}
      </div>

      {/* Bottom note */}
      <p className="mt-10 text-xs text-[#444]">
        {caseStudies.length} case studies · More work available on request
      </p>
    </div>
  );
}
