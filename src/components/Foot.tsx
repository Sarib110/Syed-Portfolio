import React from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

const LINKS = [
  ["LinkedIn", PROFILE.linkedin],
  ["Upwork", PROFILE.upwork],
  ["Fiverr", PROFILE.fiverr],
  ["NSM Labs", PROFILE.studio],
  ["GitHub", PROFILE.github],
  ["Instagram", PROFILE.instagram],
  ["Facebook", PROFILE.facebook],
];

export function Foot() {
  return (
    <footer className="foot">
      <p className="foot-mail">
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
      </p>
      <nav aria-label="Elsewhere">
        {LINKS.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
        ))}
      </nav>
      <p className="small-text">
        {PROFILE.name}, {PROFILE.location}.
        <Link href="/work">Work</Link>
        <Link href="/about">About</Link>
        <Link href="/research">Research</Link>
      </p>
    </footer>
  );
}
