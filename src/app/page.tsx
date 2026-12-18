import React from "react";
import Link from "next/link";
import {
  ENTERPRISE_PLATFORMS,
  EXPERIENCE,
  FEATURED_PROJECTS,
  HERO_STATS,
  ORGS,
  PROFILE,
  RECOGNITIONS,
  SPECIALIZATIONS,
  TECH_STACK,
} from "@/data/portfolio";
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/Icons";
import {
  KoraVisual,
  MithaqVisual,
  NebrasFeatureVisual,
  PlatformMiniBrowser,
  SiteMarginVisual,
} from "@/components/ProjectVisuals";
import { RecognitionGrid } from "@/components/RecognitionGrid";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero + 4-Column Stats */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy" data-reveal="">
              <div className="now">
                <span className="now-logo" style={{ background: "#0f1b33", padding: 4 }}>
                  <img src="/logos/diyar-mark.svg" alt="Diyar United Company" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </span>
                <span>
                  {PROFILE.currentRole} <strong>{PROFILE.currentCompany}</strong>
                </span>
              </div>

              <h1 className="display">
                I ship <span className="accent">auditable</span> AI into production.
              </h1>

              <p className="lead" style={{ maxWidth: 580 }}>
                {PROFILE.summary}
              </p>

              <div className="hero-actions">
                <Link href="/work" className="btn btn-ink">
                  <span>See What I&apos;ve Shipped</span>
                  <ArrowRight size={16} />
                </Link>
                <a href={`mailto:${PROFILE.email}`} className="btn btn-line">
                  <MailIcon size={16} />
                  <span>Email Me</span>
                </a>
                <div className="hero-socials">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon size={19} />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="GitHub"
                  >
                    <GitHubIcon size={19} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Portrait Card */}
            <div className="portrait-card" data-reveal="" style={{ "--delay": "0.08s" } as React.CSSProperties}>
              <div className="portrait-frame">
                <img src={PROFILE.avatar} alt={PROFILE.name} />
              </div>

              <div className="portrait-facts">
                <div className="portrait-fact">
                  <span className="fact-icon" style={{ background: "#e3eaf7", color: "#2f55f4" }}>
                    AI
                  </span>
                  <div>
                    <div className="fact-val">22+</div>
                    <div className="fact-label">Prod agents</div>
                  </div>
                </div>
                <div className="portrait-fact">
                  <span className="fact-icon" style={{ background: "#e4efe6", color: "#128a49" }}>
                    SR
                  </span>
                  <div>
                    <div className="fact-val">2 Papers</div>
                    <div className="fact-label">Nature Portfolio</div>
                  </div>
                </div>
                <div className="portrait-fact">
                  <span className="fact-icon" style={{ background: "#e2eff5", color: "#0284c7" }}>
                    2nd
                  </span>
                  <div>
                    <div className="fact-val">PSIFI</div>
                    <div className="fact-label">50+ teams LUMS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Stats Bar */}
          <div className="stats" data-reveal="">
            {HERO_STATS.map((s) => (
              <div key={s.value}>
                <div className="stat-num">{s.value}</div>
                <div className="stat-desc">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Organizations Strip */}
      <section className="orgs-section">
        <div className="wrap">
          <div className="orgs" data-reveal="">
            <span className="orgs-label">Where I&apos;ve built and studied</span>
            <div className="orgs-row">
              {ORGS.map((org) => (
                <div key={org.name} className="org-item">
                  <span className="org-mark" style={{ background: org.bg, padding: 4, overflow: "hidden" }}>
                    <img src={org.logo} alt={org.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </span>
                  <span>{org.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured AI Products (.section.soft) */}
      <section id="projects" className="section soft">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title">
                Products built for <span className="accent">real teams</span>.
              </h2>
              <p className="lead">
                Auditable AI products combining multi-tenant isolation, deterministic guardrails, and source-grounded citations.
              </p>
            </div>
            <Link href="/work" className="head-link">
              <span>All work</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="apps">
            {FEATURED_PROJECTS.map((project, idx) => (
              <article
                key={project.slug}
                className="app"
                data-reveal=""
                style={{ "--delay": `${idx * 0.08}s` } as React.CSSProperties}
              >
                <div className={`app-media ${project.tint}`}>
                  {project.slug === "sitemargin" ? (
                    <SiteMarginVisual />
                  ) : project.slug === "mithaq" ? (
                    <MithaqVisual />
                  ) : (
                    <KoraVisual />
                  )}
                </div>
                <div className="app-body">
                  <div className="app-head">
                    <div
                      className="app-icon"
                      style={{ background: project.iconBg, color: project.iconColor }}
                    >
                      {project.iconLabel}
                    </div>
                    <div>
                      <div className="app-name">{project.name}</div>
                      <div className="app-sub">{project.subtitle}</div>
                    </div>
                  </div>

                  <p className="app-tagline">{project.tagline}</p>
                  <p className="app-desc">{project.description}</p>

                  <div className="app-stats">
                    {project.stats.map((st) => (
                      <div key={st.label}>
                        <div className="app-stat-val">{st.value}</div>
                        <div className="app-stat-lbl">{st.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="app-foot">
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="badge-pill"
                      >
                        <span>{project.demoLabel}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="chip" style={{ fontSize: "0.82rem" }}>
                        {project.demoLabel}
                      </span>
                    )}
                    <Link href={`/work/${project.slug}`} className="case-link">
                      <span>Case study</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Open Engineering / GitHub Account Card */}
          <div className="play-account" data-reveal="">
            <div className="play-account-top">
              <div className="play-account-id">
                <div
                  className="app-icon"
                  style={{ width: 48, height: 48, background: "var(--ink)", color: "var(--bg)" }}
                >
                  <GitHubIcon size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>GitHub &amp; Core Engineering Focus</div>
                  <div style={{ fontSize: "0.88rem", color: "var(--ink-3)" }}>
                    github.com/Sarib110 · Production AI systems, multi-agent architectures &amp; research code
                  </div>
                </div>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line btn-sm"
              >
                <span>View on GitHub</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="play-apps">
              {SPECIALIZATIONS.map((spec) => (
                <div key={spec.title} className="play-mini">
                  <span
                    className="play-mini-icon"
                    style={{ background: "var(--tint-blue)", color: "var(--accent)" }}
                  >
                    {spec.badge}
                  </span>
                  <div>
                    <div className="play-mini-title">{spec.issuer}</div>
                    <div className="play-mini-sub">{spec.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Enterprise AI Platforms (.section.band dark) */}
      <section id="platforms" className="section band">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title">
                Platforms enterprises <span className="accent">run on</span>.
              </h2>
              <p className="lead">
                ISO 42001 multi-cloud AI orchestration, bilingual document pipelines, and real-time voice agents deployed across the GCC and Australia.
              </p>
            </div>
            <Link href="/work" className="head-link">
              <span>Explore platforms</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Featured NEBRAS AI 2.0 Card */}
          <div className="feature" data-reveal="">
            <NebrasFeatureVisual />
            <div className="feature-copy">
              <div className="feature-org">
                <span className="feature-org-badge" style={{ background: "#0f1b33", padding: 4 }}>
                  <img src="/logos/diyar-mark.svg" alt="Diyar United Company" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </span>
                <span>Diyar United Company · ISO 42001 Platform</span>
              </div>
              <h3>Multi-cloud enterprise AI across GCP &amp; Azure.</h3>
              <p>
                Architected a hexagonal ports-and-adapters layer switching LLM, OCR, storage, translation, and vector search between Google Cloud and Azure with a single setting—running 12 production LangGraph agents from one codebase.
              </p>
              <ul className="ticks">
                <li>
                  <CheckIcon size={16} />
                  <span>12 production LangGraph agents cutting manual review by 70%</span>
                </li>
                <li>
                  <CheckIcon size={16} />
                  <span>Arabic/English document &amp; RAG pipelines at 1,000 docs/day</span>
                </li>
                <li>
                  <CheckIcon size={16} />
                  <span>Real-time Arabic/English voice agent on Gemini Live &amp; Azure Realtime</span>
                </li>
              </ul>
              <Link href="/work/nebras-ai" className="btn btn-light">
                <span>Read NEBRAS AI case study</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* 3-Column Enterprise Platforms Grid */}
          <div className="webs">
            {ENTERPRISE_PLATFORMS.map((item, idx) => (
              <article
                key={item.name}
                className="web-card"
                data-reveal=""
                style={{ "--delay": `${idx * 0.07}s` } as React.CSSProperties}
              >
                <PlatformMiniBrowser
                  domain={item.domain}
                  title={item.name}
                  accent={item.accentColor}
                  highlights={item.highlights}
                  cover={item.cover}
                />
                <div className="web-card-body">
                  <div className="web-card-org">{item.org}</div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="web-card-foot">
                    <span className="mono">{item.stack}</span>
                    {item.slug ? (
                      <Link href={`/work/${item.slug}`} aria-label={`Read ${item.name}`}>
                        <ArrowUpRight size={15} />
                      </Link>
                    ) : (
                      <ArrowUpRight size={15} />
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Experience (.section) */}
      <section id="experience" className="section">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title">
                Where I&apos;ve <span className="accent">worked</span>.
              </h2>
              <p className="lead">
                Shipping production agentic AI, multi-tenant SaaS backends, and peer-reviewed deep learning research.
              </p>
            </div>
          </div>

          <div className="xp">
            {EXPERIENCE.map((job) => (
              <article key={job.company} className="job" data-reveal="">
                <div
                  className="job-logo"
                  style={{ background: job.logoBg, padding: 10, overflow: "hidden" }}
                >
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

      {/* 6. Research & Recognition (.section.soft) */}
      <section id="achievements" className="section soft">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title">
                Research and <span className="accent">recognition</span>.
              </h2>
              <p className="lead">
                Peer-reviewed publications in Nature Portfolio, IEEE Access peer review, and national AI competition honors. Tap a card to inspect.
              </p>
            </div>
            <Link href="/research" className="head-link">
              <span>All research</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <RecognitionGrid items={RECOGNITIONS} />
        </div>
      </section>

      {/* 7. Education (.section) */}
      <section id="education" className="section">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title">Education</h2>
            </div>
          </div>

          <div className="edus">
            <article className="edu" data-reveal="">
              <div className="edu-logo" style={{ background: "#ffffff", padding: 8, overflow: "hidden" }}>
                <img src="/logos/namal.png" alt="Namal University" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
              <div>
                <h3>Namal University</h3>
                <div className="edu-deg">BS Computer Science · GPA 3.68 / 4.00</div>
                <div className="edu-meta">Mianwali, Pakistan · 2021 – 2025</div>
                <p>
                  Focused on artificial intelligence, deep learning, computer vision, distributed systems, and database architecture.
                </p>
                <p>
                  Served as Research Assistant in Deep Learning &amp; Computer Vision (2024–2025), authoring two peer-reviewed papers in Scientific Reports.
                </p>
              </div>
            </article>

            <article className="edu" data-reveal="" style={{ "--delay": "0.08s" } as React.CSSProperties}>
              <div className="edu-logo" style={{ background: "#ffffff", padding: 10, overflow: "hidden" }}>
                <img src="/logos/ieee.svg" alt="IEEE Access" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
              <div>
                <h3>Nature Portfolio &amp; IEEE Access</h3>
                <div className="edu-deg">Published Author &amp; Peer Reviewer</div>
                <div className="edu-meta">Scientific Reports (2025) · IEEE Access</div>
                <p>
                  Published two peer-reviewed research papers in Scientific Reports covering genetic-algorithm optimization for imbalanced learning and 3D hand reconstruction.
                </p>
                <p>
                  Invited peer reviewer for IEEE Access across Artificial Intelligence, Machine Learning, and Computer Vision.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8. Tech Stack (.section.soft) */}
      <section id="stack" className="section soft">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title">
                The tools I <span className="accent">ship with</span>.
              </h2>
            </div>
          </div>

          <div className="stack" data-reveal="">
            {TECH_STACK.map((tool) => (
              <div key={tool.name} className="tool">
                <span
                  className="tool-dot mono"
                  style={{ background: tool.bg, color: tool.fg }}
                >
                  {tool.mark}
                </span>
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
