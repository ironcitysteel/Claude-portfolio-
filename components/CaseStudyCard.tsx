import Link from "next/link";
import { CaseStudy } from "@/lib/caseStudies";

type Props = {
  caseStudy: CaseStudy;
  index: number;
};

export default function CaseStudyCard({ caseStudy: cs, index }: Props) {
  return (
    <Link
      href={`/work/${cs.slug}`}
      className="group flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10 p-7 sm:p-10 bg-[#080808] border-b border-[#1e1e1e] last:border-b-0 hover:bg-[#0f0f0f] transition-colors duration-200"
    >
      {/* Number */}
      <span className="hidden sm:block text-xs font-mono text-[#333] w-8 shrink-0 pt-1">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Color swatch */}
      <div
        className="w-full sm:w-32 h-20 sm:h-20 shrink-0 rounded-sm"
        style={{ backgroundColor: cs.coverColor }}
      >
        <div className="w-full h-full flex items-center justify-center opacity-20">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="7" height="7" fill="white" />
            <rect x="14" y="3" width="7" height="7" fill="white" />
            <rect x="3" y="14" width="7" height="7" fill="white" />
            <rect x="14" y="14" width="7" height="7" fill="white" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap gap-2 mb-3">
          {cs.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-widest uppercase text-[#555] border border-[#222] px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-[#f5f5f5] leading-snug mb-1 group-hover:text-[#e8ff47] transition-colors duration-200">
          {cs.title}
        </h3>
        <p className="text-sm text-[#666] line-clamp-2">{cs.subtitle}</p>
      </div>

      {/* Meta */}
      <div className="sm:text-right shrink-0">
        <p className="text-sm font-medium text-[#888]">{cs.company}</p>
        <p className="text-xs text-[#444] mt-0.5">{cs.year}</p>
      </div>

      {/* Arrow */}
      <span className="hidden sm:block text-[#333] group-hover:text-[#e8ff47] group-hover:translate-x-1 transition-all duration-200 text-lg">
        →
      </span>
    </Link>
  );
}
