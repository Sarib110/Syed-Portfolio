"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="section band">
        <div className="wrap">
          <div className="contact" data-reveal="">
            <div className="contact-copy">
              <h2 className="title">
                Let&apos;s build something people <span className="accent">use</span>.
              </h2>
              <p className="lead" style={{ maxWidth: 540 }}>
                Multi-agent systems, real-time voice AI, or bilingual document intelligence. Tell me what you&apos;re shipping and I&apos;ll tell you how I&apos;d architect it.
              </p>
              <div className="contact-email-row">
                <a href={`mailto:${PROFILE.email}`} className="contact-email">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  data-copied={copied ? "true" : "false"}
                  onClick={handleCopy}
                >
                  {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <div className="contact-side">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-light">
                <MailIcon size={16} />
                <span>Email Me</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-band-line"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-band-line"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-row">
            <div>
              © 2026 {PROFILE.name} · {PROFILE.location}
            </div>
            <nav className="footer-nav" aria-label="Footer">
              <Link href="/work">Work</Link>
              <Link href="/about">About</Link>
              <Link href="/research">Research</Link>
              <a href={`mailto:${PROFILE.email}`}>Email</a>
            </nav>
            <div className="footer-icons">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon"
                aria-label="GitHub"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="footer-icon"
                aria-label="Email"
              >
                <MailIcon size={17} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
