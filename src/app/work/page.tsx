import React from "react";
import Link from "next/link";
import {
  ENTERPRISE_PLATFORMS,
  FEATURED_PROJECTS,
  PROFILE,
  SPECIALIZATIONS,
} from "@/data/portfolio";
import { ArrowRight, ArrowUpRight, CheckIcon, GitHubIcon } from "@/components/Icons";
import {
  KoraVisual,
  MithaqVisual,
  NebrasFeatureVisual,
  PlatformMiniBrowser,
  SiteMarginVisual,
} from "@/components/ProjectVisuals";

export const metadata = {
  title: "Work — Syed Sarib Naveed",
  description: "Production multi-agent AI platforms, bilingual document intelligence, and SaaS products.",
};

export default function WorkPage() {
  return (
    <>
      <section className="case-head">
        <div className="wrap">
          <div data-reveal="">
            <h1 className="display">
              Shipped, live and <span className="accent">in use</span>.
            </h1>
            <p className="lead" style={{ maxWidth: 640, marginTop: 20 }}>
              Multi-tenant AI SaaS products, ISO 42001 enterprise agent platforms, and real-time voice systems deployed for clients across the GCC and Australia.
            </p>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">AI Products</h2>
              <p className="lead">End-to-end SaaS applications engineered with strict tenant isolation and grounded AI citations.</p>
            </div>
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
                  <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>GitHub · Sarib110</div>
                  <div style={{ fontSize: "0.88rem", color: "var(--ink-3)" }}>
                    Explore repositories, agent frameworks, and engineering prototypes.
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

      <section className="section band">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">Enterprise AI platforms</h2>
              <p className="lead">Multi-cloud agentic systems, voice telephony bridges, and SaaS billing engines.</p>
            </div>
          </div>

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
                Ports-and-adapters layer switching between Google Cloud and Azure with one setting, powering 12 production LangGraph agents and a real-time Arabic/English voice agent.
              </p>
              <ul className="ticks">
                <li>
                  <CheckIcon size={16} />
                  <span>12 production LangGraph agents cutting manual review by 70%</span>
                </li>
                <li>
                  <CheckIcon size={16} />
                  <span>Arabic/English document pipelines at 1,000 docs/day</span>
                </li>
                <li>
                  <CheckIcon size={16} />
                  <span>250+ automated tests across shared multi-tenant services</span>
                </li>
              </ul>
              <Link href="/work/nebras-ai" className="btn btn-light">
                <span>Read case study</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="webs">
            {ENTERPRISE_PLATFORMS.map((item) => (
              <article key={item.name} className="web-card" data-reveal="">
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
    </>
  );
}
