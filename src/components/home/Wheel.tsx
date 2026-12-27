"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { JOBS } from "@/data/home";
import { prefersCalm, useScrollProgress } from "./scroll";

const LAST = JOBS.length - 1;
const RING = "Building agents · Answering phones · Reading contracts · ".repeat(2);

export function Wheel() {
  const root = useRef<HTMLElement>(null);
  const shown = useRef(0);
  const [current, setCurrent] = useState(0);

  useScrollProgress(root, (progress) => {
    const spot = progress * LAST;
    const nearest = Math.round(spot);
    const off = spot - nearest;
    // Ease with a cube, so each card pauses at the top before the next arrives.
    const turn = nearest + 4 * off ** 3;
    root.current?.style.setProperty("--turn", turn.toFixed(4));
    if (nearest !== shown.current) {
      shown.current = nearest;
      setCurrent(nearest);
    }
  });

  const goTo = (index: number) => {
    const section = root.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (index / LAST) * travel, behavior: prefersCalm() ? "instant" : "smooth" });
  };

  return (
    <section className="dial" id="work" ref={root} style={{ "--count": JOBS.length } as React.CSSProperties}>
      <div className="pinned">
        <div className="dial-text">
          <h2>
            Ten builds.
            <br />
            One laptop.
          </h2>
          <div className="dial-now">
            {JOBS.map((job, i) => (
              <article key={job.picture} className={i === current ? "is-on" : undefined}>
                <h3>{job.title}</h3>
                <p className="dial-who">{job.who}</p>
                <p className="big-text">{job.text}</p>
                {job.href.startsWith("http") ? (
                  <a className="bar-link" href={job.href} target="_blank" rel="noopener noreferrer">Open the demo</a>
                ) : (
                  <Link className="bar-link" href={job.href}>Read more</Link>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="dial-hub">
          <svg className="dial-ring" viewBox="-100 -100 200 200" aria-hidden="true">
            <path id="dial-path" d="M-92 0a92 92 0 1 1 184 0a92 92 0 1 1-184 0" fill="none" />
            <text>
              <textPath href="#dial-path" textLength="574">{RING}</textPath>
            </text>
          </svg>
          <ul>
            {JOBS.map((job, i) => (
              <li key={job.picture} style={{ "--at": i } as React.CSSProperties}>
                <button type="button" aria-label={job.title} aria-current={i === current} onClick={() => goTo(i)}>
                  <img src={`/art/work/${job.picture}.webp`} width={840} height={840} alt="" loading="lazy" />
                  <b>{job.title}</b>
                </button>
              </li>
            ))}
          </ul>
          <img className="dial-seat" src="/art/seated.webp" width={793} height={1000} alt="Cartoon Sarib sitting on the floor with a laptop" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
