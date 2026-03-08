"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "mailto:hello@janedoe.com", label: "Contact", external: true },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#1e1e1e] bg-[#080808]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-sm font-semibold tracking-widest uppercase text-[#f5f5f5] hover:text-[#e8ff47] transition-colors duration-200"
        >
          Jane Doe
        </Link>

        {/* Desktop links */}
        <ul className="hidden sm:flex items-center gap-8">
          {links.map((link) => {
            const isActive = !link.external && pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className={`text-sm tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-[#e8ff47]"
                      : "text-[#888] hover:text-[#f5f5f5]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden flex flex-col gap-1.5 p-2 -mr-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-px bg-[#f5f5f5] transition-all duration-200 ${
              menuOpen ? "rotate-45 translate-y-[9px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-[#f5f5f5] transition-all duration-200 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-[#f5f5f5] transition-all duration-200 ${
              menuOpen ? "-rotate-45 -translate-y-[9px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden border-t border-[#1e1e1e] bg-[#080808]">
          <ul className="flex flex-col px-5 py-4 gap-4">
            {links.map((link) => {
              const isActive = !link.external && pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`text-base tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-[#e8ff47]"
                        : "text-[#888] hover:text-[#f5f5f5]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
