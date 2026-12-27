"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/data/home";
import { PROFILE } from "@/data/portfolio";

export function TopBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [section, setSection] = useState("");
  const openRef = useRef(false);
  openRef.current = open;

  // Out of the way while reading down, back as soon as you scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 8) return;
      setAway(now > last && now > 200 && !openRef.current);
      last = now;
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setAway(false);
    setSection("");
    if (!isHome) return;
    const watch = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setSection((old) => (isIntersecting ? target.id : old === target.id ? "" : old));
        }
      },
      { rootMargin: "-45% 0px -54%" },
    );
    NAV.forEach(({ id }) => {
      const target = document.getElementById(id);
      if (target) watch.observe(target);
    });
    return () => watch.disconnect();
  }, [pathname, isHome]);

  const to = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  const close = () => setOpen(false);

  return (
    <header className={`topbar${open ? " is-open" : ""}${away ? " is-away" : ""}`} onFocus={() => setAway(false)}>
      <Link className="topbar-name" href="/" onClick={close}>{PROFILE.name}</Link>
      <button className="topbar-menu" type="button" aria-expanded={open} aria-controls="sections" onClick={() => setOpen((o) => !o)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="sections" aria-label="Sections">
        {NAV.map(({ label, id }) => (
          <a key={id} href={to(id)} aria-current={section === id ? "true" : undefined} onClick={close}>{label}</a>
        ))}
        <Link href="/research" aria-current={pathname === "/research" ? "page" : undefined} onClick={close}>Research</Link>
        <a className="block-btn dark" href={to("ask")} onClick={close}>Talk to me</a>
      </nav>
    </header>
  );
}
