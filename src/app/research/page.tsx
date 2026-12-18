import React from "react";
import { RECOGNITIONS, SPECIALIZATIONS } from "@/data/portfolio";
import { ArrowUpRight } from "@/components/Icons";

export const metadata = {
  title: "Research & Recognition — Syed Sarib Naveed",
  description: "Peer-reviewed publications in Scientific Reports (Nature Portfolio), IEEE Access peer review, and AI specializations.",
};

export default function ResearchPage() {
  const publications = RECOGNITIONS.filter((r) => r.category === "Publications");
  const honors = RECOGNITIONS.filter((r) => r.category === "Honors & Service");

  return (
    <>
      <section className="case-head">
        <div className="wrap">
          <div data-reveal="">
            <h1 className="display accent">Research</h1>
            <p className="lead" style={{ maxWidth: 660, marginTop: 18 }}>
              Peer-reviewed publications in <em>Scientific Reports</em> (Nature Portfolio), academic peer review for <em>IEEE Access</em>, national AI competition honors, and core production AI specializations.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Peer-Reviewed Publications */}
      <section className="section soft">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">Peer-reviewed publications</h2>
            </div>
          </div>

          <div className="certs" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
            {publications.map((pub, idx) => (
              <article
                key={pub.id}
                className="cert"
                data-reveal=""
                style={{ "--delay": `${idx * 0.06}s` } as React.CSSProperties}
              >
                <div className="cert-frame" style={{ background: pub.tint, padding: 0 }}>
                  <img
                    src={pub.cover}
                    alt={pub.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <span className="ach-rank">{pub.rank}</span>
                </div>
                <div className="cert-body">
                  <div className="cert-issuer">{pub.event}</div>
                  <h3>{pub.title}</h3>
                  <p style={{ margin: "0 0 14px", fontSize: "0.9rem", color: "var(--ink-2)" }}>
                    {pub.description}
                  </p>
                  <div
                    className="cert-date"
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}
                  >
                    <span>{pub.venue}</span>
                    {pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chip"
                        style={{ fontSize: "0.8rem", padding: "5px 12px" }}
                      >
                        <span>{pub.linkLabel || "Read Paper"}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Academic Service & Honors */}
      <section className="section">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">Honors &amp; academic service</h2>
            </div>
          </div>

          <div className="certs" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
            {honors.map((item, idx) => (
              <article
                key={item.id}
                className="cert"
                data-reveal=""
                style={{ "--delay": `${idx * 0.06}s` } as React.CSSProperties}
              >
                <div className="cert-frame" style={{ background: item.tint, padding: 0 }}>
                  <img
                    src={item.cover}
                    alt={item.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <span className="ach-rank">{item.rank}</span>
                </div>
                <div className="cert-body">
                  <div className="cert-issuer">{item.event}</div>
                  <h3>{item.title}</h3>
                  <p style={{ margin: "0 0 14px", fontSize: "0.9rem", color: "var(--ink-2)" }}>
                    {item.description}
                  </p>
                  <div className="cert-date">{item.venue}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Production AI Specializations */}
      <section className="section soft">
        <div className="wrap">
          <div className="head" data-reveal="">
            <div className="head-copy">
              <h2 className="title-sm">Core engineering specializations</h2>
            </div>
          </div>

          <div className="certs">
            {SPECIALIZATIONS.map((spec, idx) => (
              <article
                key={spec.title}
                className="cert"
                data-reveal=""
                style={{ "--delay": `${idx * 0.06}s` } as React.CSSProperties}
              >
                <div className="cert-frame">
                  <span
                    className="mono"
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      background: "var(--surface)",
                      color: "var(--accent)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    {spec.badge}
                  </span>
                  <div style={{ fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.25 }}>
                    {spec.title}
                  </div>
                </div>
                <div className="cert-body">
                  <div className="cert-issuer">{spec.issuer}</div>
                  <h3>{spec.title}</h3>
                  <div className="cert-date mono">{spec.date}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
