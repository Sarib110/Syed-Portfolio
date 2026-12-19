"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HERO_STATS, PROFILE } from "@/data/portfolio";
import { ArrowRight, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";

interface Statement {
  id: string;
  tag: string;
  line1: string;
  accent: string;
  line2: string;
}

const STATEMENTS: Statement[] = [
  {
    id: "agents",
    tag: "01 · Production Agents",
    line1: "NEED",
    accent: "AUDITABLE AI",
    line2: "IN PRODUCTION?",
  },
  {
    id: "cloud",
    tag: "02 · Multi-Cloud Systems",
    line1: "SCALING",
    accent: "LANGGRAPH & VOICE",
    line2: "ACROSS CLOUDS?",
  },
  {
    id: "ask",
    tag: "03 · Let's Build",
    line1: "ASK",
    accent: "SYED SARIB.",
    line2: "READY TO SHIP.",
  },
];

export function PendulumHero() {
  const stageRef = useRef<HTMLElement | null>(null);
  const armRef = useRef<HTMLDivElement | null>(null);
  const portraitArmRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Physics state kept in refs for 60fps requestAnimationFrame with zero React re-renders per frame
  const physicsRef = useRef({
    angle: 14, // initial release angle in degrees for immediate live swing on load
    velocity: 0,
    targetAngle: 0,
    dragging: false,
    pointerActive: false,
    lastZone: 0,
    idlePhase: 0,
    portraitAngle: 3.2,
    portraitVel: 0,
    portraitTarget: 0,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      if (armRef.current) armRef.current.style.transform = "rotate(0deg)";
      if (portraitArmRef.current) portraitArmRef.current.style.transform = "rotate(0deg)";
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const p = physicsRef.current;

      if (!p.dragging) {
        if (!p.pointerActive) {
          // Gentle autonomous pendulum breathing when cursor isn't driving it
          p.idlePhase += dt * 1.35;
          p.targetAngle = Math.sin(p.idlePhase) * 16;
        }
        // Damped harmonic spring-pendulum physics
        const stiffness = p.pointerActive ? 34 : 18;
        const damping = p.pointerActive ? 5.2 : 2.6;
        const accel = (p.targetAngle - p.angle) * stiffness - p.velocity * damping;
        p.velocity += accel * dt;
        p.angle += p.velocity * dt;
      }

      // Clamp to realistic pendulum arc
      const clampedAngle = Math.max(-34, Math.min(34, p.angle));

      if (armRef.current) {
        armRef.current.style.transform = `rotate(${clampedAngle.toFixed(2)}deg)`;
      }

      // Secondary micro-pendulum physics for the suspended portrait card
      const pStiff = 16;
      const pDamp = 3.2;
      const pAccel = (p.portraitTarget - p.portraitAngle) * pStiff - p.portraitVel * pDamp;
      p.portraitVel += pAccel * dt;
      p.portraitAngle += p.portraitVel * dt;
      if (portraitArmRef.current) {
        portraitArmRef.current.style.transform = `rotate(${p.portraitAngle.toFixed(2)}deg)`;
      }

      // Map pendulum swing angle -> 3 dynamic headline zones
      let nextZone = 1;
      if (clampedAngle <= -6.5) nextZone = 0;
      else if (clampedAngle >= 6.5) nextZone = 2;

      if (nextZone !== p.lastZone) {
        p.lastZone = nextZone;
        setActiveIdx(nextZone);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const angleFromPointer = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage) return 0;
    const rect = stage.getBoundingClientRect();
    const pivotX = rect.left + rect.width / 2;
    const pivotY = rect.top;
    const dx = clientX - pivotX;
    const dy = Math.max(80, clientY - pivotY);
    // Negative atan2 so moving cursor right swings bob right (positive CSS rotate is clockwise/left, negative is right)
    const deg = -(Math.atan2(dx, dy) * 180) / Math.PI;
    return Math.max(-32, Math.min(32, deg * 0.95));
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const p = physicsRef.current;
    p.pointerActive = true;
    const desired = angleFromPointer(e.clientX, e.clientY);
    if (p.dragging) {
      p.angle = desired;
      p.velocity = 0;
    } else {
      // Gentle magnetic pull toward cursor
      p.targetAngle = desired * 0.72;
    }
  };

  const handleStageMouseLeave = () => {
    const p = physicsRef.current;
    p.pointerActive = false;
    if (p.dragging) {
      p.dragging = false;
      setIsDragging(false);
    }
  };

  const handleBobPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = physicsRef.current;
    p.dragging = true;
    p.pointerActive = true;
    setIsDragging(true);
  };

  const handleBobPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const p = physicsRef.current;
    if (!p.dragging) return;
    const nextAngle = angleFromPointer(e.clientX, e.clientY);
    p.velocity = (nextAngle - p.angle) * 12;
    p.angle = nextAngle;
  };

  const handleBobPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const p = physicsRef.current;
    p.dragging = false;
    p.pointerActive = false;
    setIsDragging(false);
  };

  const triggerZone = (idx: number) => {
    const p = physicsRef.current;
    p.pointerActive = false;
    // Give a real physical impulse toward the chosen zone
    const impulseMap = [-22, 0, 22];
    const target = impulseMap[idx] ?? 0;
    p.velocity += (target - p.angle) * 3.4;
    p.lastZone = idx;
    setActiveIdx(idx);
  };

  const nudgePortrait = (dir: number) => {
    const p = physicsRef.current;
    p.portraitVel += dir * 14;
  };

  const current = STATEMENTS[activeIdx];

  return (
    <>
      {/* 1. Interactive Pendulum Stage (Full-Bleed Editorial Hero) */}
      <section
        ref={stageRef}
        className="pendulum-hero"
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
      >
        {/* Top Pivot Anchor + Hanging Swinging Pendulum */}
        <div className="pendulum-rig" aria-hidden="false">
          <div className="pendulum-pivot" />
          <div ref={armRef} className="pendulum-arm">
            <div className="pendulum-cord" />
            <button
              type="button"
              className={`pendulum-bob${isDragging ? " dragging" : ""}`}
              onPointerDown={handleBobPointerDown}
              onPointerMove={handleBobPointerMove}
              onPointerUp={handleBobPointerUp}
              onClick={() => triggerZone((activeIdx + 1) % STATEMENTS.length)}
              aria-label="Drag or click the swinging SS pendulum to cycle focus statements"
              title="Drag or click to swing"
            >
              <span className="pendulum-bob-pin" />
              <span className="pendulum-bob-monogram">SS</span>
              <span className="pendulum-bob-dot" />
            </button>
          </div>
        </div>

        <div className="wrap pendulum-inner">
          {/* Dynamic Headline Driven by Pendulum Angle */}
          <div className="pendulum-stage-copy">
            <div className="pendulum-tag mono" key={`tag-${current.id}`}>
              <span className="pendulum-live-dot" />
              <span>{current.tag}</span>
            </div>

            <h1 className="pendulum-display" key={`hl-${current.id}`}>
              <span>{current.line1} </span>
              <span className="pendulum-accent">{current.accent}</span>
              <br />
              <span>{current.line2}</span>
            </h1>

            {/* Interactive Zone Pills */}
            <div className="pendulum-zones" role="tablist" aria-label="Focus areas">
              {STATEMENTS.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIdx === idx}
                  className={`pendulum-zone-pill${activeIdx === idx ? " active" : ""}`}
                  onClick={() => triggerZone(idx)}
                >
                  {st.tag.split("·")[1]?.trim() ?? st.id}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Micro-Bar inside Pendulum Hero */}
          <div className="pendulum-foot">
            <div className="pendulum-role mono">
              {PROFILE.currentRole} <strong>{PROFILE.currentCompany}</strong>
            </div>
            <div className="pendulum-hint mono">
              Move cursor or drag <strong>SS</strong> to swing
            </div>
          </div>
        </div>
      </section>

      {/* 2. Meet Syed Sarib + Suspended Swinging Portrait Card + 4-Column Stats */}
      <section className="hero hero-suspended">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy" data-reveal="">
              <div className="now">
                <span className="now-logo" style={{ background: "#0f1b33", padding: 4 }}>
                  <img
                    src="/logos/diyar-mark.svg"
                    alt="Diyar United Company"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </span>
                <span>
                  {PROFILE.currentRole} <strong>{PROFILE.currentCompany}</strong>
                </span>
              </div>

              <h2 className="title">
                Meet <span className="accent">{PROFILE.name}</span>.
              </h2>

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

            {/* Right Suspended Portrait Card (Echoes the Pendulum Motif) */}
            <div
              className="suspended-wrap"
              onMouseEnter={() => nudgePortrait(1)}
              onMouseLeave={() => nudgePortrait(-0.5)}
              onClick={() => nudgePortrait(1.2)}
            >
              <div className="suspended-pin" />
              <div ref={portraitArmRef} className="suspended-arm">
                <div className="suspended-cord" />
                <div className="portrait-card suspended-card" data-reveal="" style={{ "--delay": "0.08s" } as React.CSSProperties}>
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
    </>
  );
}
