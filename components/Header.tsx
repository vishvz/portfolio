"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/projects";
import { publishedPosts } from "@/content/writing";
import SocialLinks from "./SocialLinks";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
  // Shown once a post is published; not a section, so never "active" on the home page.
  ...(publishedPosts.length ? [{ href: "/writing", label: "Writing" }] : []),
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Active link: the section crossing the upper part of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    for (const link of navLinks) {
      const el = document.getElementById(link.href.slice(2));
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  const linkClass = (href: string) =>
    activeSection === href.slice(2) ? "text-accent" : "text-fg-2 hover:text-fg";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? "bg-bg/95 backdrop-blur-sm border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="max-w-6xl mx-auto px-6 lg:px-12 py-2 flex items-center justify-between"
      >
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-fg hover:text-accent transition-colors"
        >
          Vishvajeet
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`text-sm transition-colors ${linkClass(link.href)}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <span className="w-px h-4 bg-line" />

          <SocialLinks />

          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener"
            data-track="resume_view"
            className="press px-4 py-1.5 text-sm font-medium bg-accent text-bg hover:bg-accent-2"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden grid place-items-center size-11 text-fg-2 hover:text-fg"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {mobileMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="menu-in lg:hidden">
          <ul className="px-6 py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-3 text-lg transition-colors ${linkClass(link.href)}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="px-6 py-3 border-t border-line flex items-center justify-between">
            <div className="-ml-3">
              <SocialLinks size={20} />
            </div>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener"
              data-track="resume_view"
              className="press px-4 py-2.5 text-sm font-medium bg-accent text-bg hover:bg-accent-2"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
