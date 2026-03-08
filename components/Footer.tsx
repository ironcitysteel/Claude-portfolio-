import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e1e] mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="text-sm text-[#888]">
            © {new Date().getFullYear()} Jane Doe. All rights reserved.
          </p>
          <p className="text-xs text-[#555] mt-1">
            UX Designer · London, UK
          </p>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#888] hover:text-[#f5f5f5] transition-colors duration-200"
          >
            LinkedIn
          </Link>
          <Link
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#888] hover:text-[#f5f5f5] transition-colors duration-200"
          >
            Dribbble
          </Link>
          <Link
            href="mailto:hello@janedoe.com"
            className="text-sm text-[#888] hover:text-[#f5f5f5] transition-colors duration-200"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
