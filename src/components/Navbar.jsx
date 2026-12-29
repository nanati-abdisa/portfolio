"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  Code2,
  FolderGit2,
  Mail,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { NAV_ITEMS } from "@/data/socialLinks";
import { GitHubIcon } from "@/components/SocialIcons";

const NAV_ICONS = {
  home: Home,
  about: User,
  skills: Code2,
  projects: FolderGit2,
  contact: Mail,
};

function BrandMonogram() {
  return (
    <svg
      className="brand-logo-mark"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 29V7L28 29V7"
        stroke="#7DEBFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 29V16"
        stroke="#00CFE8"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <circle cx="28" cy="7" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHomePage) {
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current = "home";
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link
          href="/#home"
          className="brand-logo"
          aria-label="Nanati Abdisa — Home"
          onClick={() => handleLinkClick("home")}
        >
          <BrandMonogram />
          <span className="brand-logo-text">Nanati</span>
        </Link>

        <nav className="nav-pill" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.id] || Home;
            const isActive = isHomePage && activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={isHomePage ? `#${item.id}` : item.href}
                className={`nav-link ${isActive ? "active" : ""}`}
                onClick={() => handleLinkClick(item.id)}
              >
                <Icon size={15} strokeWidth={2} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          href="/collaborate"
          className="nav-collaborate"
          aria-label="Let's Collaborate"
        >
          <GitHubIcon size={17} />
          <span>Let&apos;s Collaborate</span>
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-menu"
          aria-label="Mobile navigation"
        >
          <div className="mobile-menu-links">
            {NAV_ITEMS.map((item) => {
              const Icon = NAV_ICONS[item.id] || Home;
              const isActive = isHomePage && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={isHomePage ? `#${item.id}` : item.href}
                  className={`mobile-nav-link ${isActive ? "active" : ""}`}
                  onClick={() => handleLinkClick(item.id)}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <Link
              href="/collaborate"
              className="btn-primary mobile-collaborate"
              onClick={() => setMobileOpen(false)}
            >
              <GitHubIcon size={18} />
              <span>Let&apos;s Collaborate</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
