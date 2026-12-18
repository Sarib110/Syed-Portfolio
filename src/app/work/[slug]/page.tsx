import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_CASE_STUDIES } from "@/data/portfolio";
import { ArrowRight, ArrowUpRight, CheckIcon, LayersIcon } from "@/components/Icons";

export function generateStaticParams() {
  return ALL_CASE_STUDIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = ALL_CASE_STUDIES.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study — Syed Sarib Naveed" };
  return {
    title: `${project.name} — Syed Sarib Naveed`,
    description: project.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = ALL_CASE_STUDIES.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <section className="case-head">
        <div className="wrap">
          <div data-reveal="">
            <div className="breadcrumb">
              <Link href="/work">Work</Link>
              <span>›</span>
              <span>{project.name}</span>
            </div>

            <div className="case-id">
              <div
                className="case-icon"
                style={{ background: project.iconBg, color: project.iconColor }}
              >
                {project.iconLabel}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "1.15rem" }}>{project.name}</div>
                <div style={{ fontSize: "0.9rem", color: "var(--ink-3)" }}>{project.subtitle}</div>
              </div>
            </div>

            <h1 className="display-case" style={{ maxWidth: 920 }}>
              {project.tagline}
            </h1>

            <p className="lead" style={{ maxWidth: 680, marginTop: 22 }}>
              {project.description}
            </p>

            {project.demoUrl && (
              <div className="hero-actions" style={{ marginTop: 24 }}>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            )}

            <div className="case-meta">
              <div>
                <div className="case-meta-lbl">My role</div>
                <div className="case-meta-val">{project.role}</div>
              </div>
              <div>
                <div className="case-meta-lbl">Domain</div>
                <div className="case-meta-val">{project.category}</div>
              </div>
              <div>
                <div className="case-meta-lbl">Timeline</div>
                <div className="case-meta-val">{project.when}</div>
              </div>
              <div>
                <div className="case-meta-lbl">Key outcome</div>
                <div className="case-meta-val">{project.impactMetric}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section soft" style={{ paddingTop: 48 }}>
        <div className="wrap">
          {project.slug === "sitemargin" && (
            <div className="case-hero" data-reveal="" style={{ padding: 0, background: "transparent" }}>
              <img
                src="/products/sitemargin-thumb.jpg"
                alt="SiteMargin multi-tenant construction EVM cost control SaaS and AI Copilot"
                style={{ width: "100%", aspectRatio: "16 / 9.5", objectFit: "cover", borderRadius: "var(--r-lg)" }}
              />
            </div>
          )}

          {project.slug === "mithaq" && (
            <div className="case-hero" data-reveal="" style={{ padding: 0, background: "transparent" }}>
              <img
                src="/products/mithaq-thumb.jpg"
                alt="Mithaq bilingual AI contract review and automated Word redlining"
                style={{ width: "100%", aspectRatio: "16 / 9.5", objectFit: "cover", borderRadius: "var(--r-lg)" }}
              />
            </div>
          )}

          {project.slug === "kora" && (
            <div className="case-hero" data-reveal="" style={{ padding: 0, background: "transparent" }}>
              <img
                src="/products/kora-thumb.jpg"
                alt="Kora multi-tenant enterprise Voice Operations platform"
                style={{ width: "100%", aspectRatio: "16 / 9.5", objectFit: "cover", borderRadius: "var(--r-lg)" }}
              />
            </div>
          )}

          {project.slug === "nebras-ai" && (
            <div className="case-hero" data-reveal="" style={{ padding: 0, background: "transparent" }}>
              <img
                src="/covers/nebras.jpg"
                alt="NEBRAS AI 2.0 multi-cloud enterprise AI orchestration platform"
                style={{ width: "100%", aspectRatio: "16 / 9.5", objectFit: "cover", borderRadius: "var(--r-lg)" }}
              />
            </div>
          )}

          {project.slug === "veloq-procurement" && (
            <div className="case-hero" data-reveal="" style={{ padding: 0, background: "transparent" }}>
              <img
                src="/covers/procurement.jpg"
                alt="Procurement Automation Platform with 10+ LangGraph agents"
                style={{ width: "100%", aspectRatio: "16 / 9.5", objectFit: "cover", borderRadius: "var(--r-lg)" }}
              />
            </div>
          )}

          {project.slug === "spree-ai" && (
            <div className="case-hero" data-reveal="" style={{ padding: 0, background: "transparent" }}>
              <img
                src="/covers/spree-ai.jpg"
                alt="Spree AI Billing Assistant on SpreeSuite multi-tenant SaaS"
                style={{ width: "100%", aspectRatio: "16 / 9.5", objectFit: "cover", borderRadius: "var(--r-lg)" }}
              />
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">What it does</h2>
            </div>
          </div>

          <div className="features">
            {project.features.map((feat, idx) => (
              <article
                key={feat.title}
                className="feat"
                data-reveal=""
                style={{ "--delay": `${idx * 0.06}s` } as React.CSSProperties}
              >
                <div className="feat-icon">
                  <LayersIcon size={20} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap">
          <div className="split2" data-reveal="">
            <div>
              <h2 className="title-sm">What I built</h2>
              <p className="lead" style={{ marginTop: 12 }}>
                End-to-end architecture, implementation, and production reliability.
              </p>
            </div>
            <div>
              <ul className="did">
                {project.did.map((item) => (
                  <li key={item}>
                    <CheckIcon size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="tools-line">
                {project.stack.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Link href={`/work/${project.nextSlug}`} className="next-banner" data-reveal="">
            <div>
              <div style={{ fontSize: "0.86rem", color: "var(--band-ink-2)", marginBottom: 8 }}>
                Next project
              </div>
              <h2 className="title-sm" style={{ color: "var(--band-ink)" }}>
                {project.nextName}
              </h2>
              <p style={{ margin: "10px 0 0", color: "var(--band-ink-2)", maxWidth: 560 }}>
                {project.nextTagline}
              </p>
            </div>
            <span className="next-circle" aria-hidden="true">
              <ArrowRight size={22} />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
