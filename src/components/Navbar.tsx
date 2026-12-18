"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/portfolio";
import { ArrowRight, CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/about" },
  { label: "Research", href: "/research" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    const initial = stored === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("theme", next);
  };

  return (
    <header className="nav" data-scrolled={scrolled ? "true" : "false"}>
      <div className="nav-inner">
        <Link href="/" className="brand">
          <span className="brand-avatar">
            <img src={PROFILE.avatar} alt={PROFILE.name} />
          </span>
          <span>{PROFILE.name}</span>
        </Link>

        <div className="nav-right">
          <nav className="nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                item.href !== "/#experience" &&
                (pathname === item.href || pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>

            <a href="#contact" className="btn btn-ink btn-sm nav-cta">
              Get in Touch
            </a>

            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      <nav className="sheet" data-open={open ? "true" : "false"} aria-label="Mobile navigation">
        <Link
          href="/"
          className="sheet-link"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          <span>Home</span>
          <ArrowRight size={16} />
        </Link>
        {NAV_ITEMS.map((item) => {
          const isCurrent =
            item.href !== "/#experience" &&
            (pathname === item.href || pathname.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              className="sheet-link"
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowRight size={16} />
            </Link>
          );
        })}
        <a
          href="#contact"
          className="btn btn-ink sheet-cta"
          onClick={() => setOpen(false)}
        >
          Get in Touch
        </a>
      </nav>
    </header>
  );
}
