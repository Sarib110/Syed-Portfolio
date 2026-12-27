import React from "react";
import Link from "next/link";
import { EXPERIENCE, OTHER_SYSTEMS, PROFILE, RECOGNITIONS, TECH_STACK } from "@/data/portfolio";
import { ArrowUpRight, LinkedInIcon, MailIcon } from "@/components/Icons";
import { RecognitionGrid } from "@/components/RecognitionGrid";

export const metadata = {
  title: "About — Syed Sarib Naveed",
  description: "Background, experience, and research of Syed Sarib Naveed, AI Engineer.",
};

export default function AboutPage() {
  return (
    <>
      <section className="case-head">
        <div className="wrap">
          <div className="about-head" data-reveal="">
            <div className="portrait-card" style={{ marginLeft: 0 }}>
              <div className="portrait-frame">
                <img src="/art/photo.webp" width={1256} height={1598} alt={PROFILE.name} />
              </div>
            </div>

            <div>
              <h1 className="display-case">
                Hi, I&apos;m <span className="accent">{PROFILE.name}</span>.
              </h1>

              <div className="prose">
                <p>
                  Most AI portfolios stop at prompt wrappers and weekend demos. My work starts where enterprise production gets hard: auditable multi-agent orchestration, real-time bilingual Arabic/English voice telephony, and document-intelligence pipelines that teams actually stake decisions on.
                </p>
                <p>
                  Over the past two years across the GCC and Australia, I&apos;ve architected a hexagonal GCP/Azure ports-and-adapters layer for an ISO 42001 AI platform, shipped 22+ production LangGraph agents (including for Kuwait Oil Company), bridged Gemini Live and Azure Realtime phone agents into Cisco/Asterisk on-premises, and built OCR-grounded pipelines processing 1,000+ documents a day.
                </p>
                <p>
                  On the research side, I graduated in Computer Science from Namal University (GPA 3.68/4.00), published two peer-reviewed papers in <em>Scientific Reports</em> (Nature Portfolio), placed 2nd of 50+ teams at PSIFI XVI AI Nexus (LUMS), and serve as an invited peer reviewer for <em>IEEE Access</em>.
                </p>
              </div>

              <div className="hero-actions" style={{ marginTop: 28 }}>
                <a href={`mailto:${PROFILE.email}`} className="btn btn-ink">
                  <MailIcon size={16} />
                  <span>Email Me</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-line"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section blue">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">Research &amp; Recognition</h2>
            </div>
          </div>
          <RecognitionGrid items={RECOGNITIONS} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">Experience</h2>
            </div>
          </div>
          <div className="xp">
            {EXPERIENCE.map((job) => (
              <article key={job.company} className="job" data-reveal="">
                <div className="job-logo" style={{ background: job.logoBg, padding: 10, overflow: "hidden" }}>
                  <img src={job.logoSrc} alt={job.company} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
                <div className="job-main">
                  <h3>{job.company}</h3>
                  <div className="job-role">{job.role}</div>
                  <p className="job-intro">{job.intro}</p>
                  <ul className="job-bullets">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {job.chips && (
                    <div className="job-chips">
                      {job.chips.map((c) => (
                        <Link key={c.label} href={c.href} className="chip">
                          <span>{c.label}</span>
                          <ArrowUpRight size={13} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <div className="job-meta">
                  <div className="job-date">{job.date}</div>
                  <div className="job-type">{job.type}</div>
                  <div className="job-loc">{job.location}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section peach">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">Core architectures &amp; systems</h2>
            </div>
          </div>
          <div className="labs" data-reveal="">
            {OTHER_SYSTEMS.map((sys) => (
              <div key={sys.name} className="lab-row">
                <div className="lab-name">{sys.name}</div>
                <div className="lab-desc">{sys.desc}</div>
                <span className="tag">{sys.tag}</span>
              </div>
            ))}
          </div>
          <div className="tools-line" data-reveal="">
            {TECH_STACK.map((tool) => (
              <span key={tool.name} className="chip">{tool.name}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
