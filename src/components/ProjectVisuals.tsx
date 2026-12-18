import React from "react";

export function SiteMarginVisual() {
  return (
    <img
      src="/products/sitemargin-thumb.jpg"
      alt="SiteMargin multi-tenant construction EVM cost control SaaS and AI Copilot"
      style={{ objectPosition: "center" }}
    />
  );
}

export function MithaqVisual() {
  return (
    <img
      src="/products/mithaq-thumb.jpg"
      alt="Mithaq bilingual AI contract review and automated Word redlining"
      style={{ objectPosition: "center" }}
    />
  );
}

export function KoraVisual() {
  return (
    <img
      src="/products/kora-thumb.jpg"
      alt="Kora multi-tenant enterprise Voice Operations platform"
      style={{ objectPosition: "center" }}
    />
  );
}

export function NebrasFeatureVisual() {
  return (
    <div className="feature-cover">
      <img
        src="/covers/nebras.jpg"
        alt="NEBRAS AI 2.0 multi-cloud GCP and Azure enterprise AI orchestration platform with Gemini Live voice agent"
      />
    </div>
  );
}

export function PlatformMiniBrowser({
  title,
  cover,
}: {
  domain?: string;
  title: string;
  accent?: string;
  highlights?: string[];
  cover: string;
}) {
  return (
    <div className="web-card-media">
      <img src={cover} alt={title} />
    </div>
  );
}
