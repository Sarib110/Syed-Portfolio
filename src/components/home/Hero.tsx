"use client";

import React, { useRef } from "react";
import { PROFILE } from "@/data/portfolio";
import { useScrollProgress } from "./scroll";

const REST = 88; // where the white line waits, in % of the screen
const SWAP = 25; // past this point the drawing takes the clicks

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const drawing = useRef<HTMLDivElement>(null);

  useScrollProgress(root, (progress) => {
    const line = REST - Math.min(1, progress / 0.82) * (REST + 1);
    root.current?.style.setProperty("--line", `${line}%`);
    if (photo.current) photo.current.inert = line < SWAP;
    if (drawing.current) drawing.current.inert = line >= SWAP;
  });

  return (
    <section className="split" id="top" ref={root}>
      <div className="pinned">
        <div className="half half-photo" ref={photo}>
          <h1 className="half-words">
            <span>Sarib</span> <span>Naveed</span>
          </h1>
          <img
            src="/art/photo.webp"
            width={1256}
            height={1598}
            alt="Syed Sarib Naveed, arms crossed, in a black kurta"
            fetchPriority="high"
          />
          <p className="half-lead big-text">
            AI engineer. I build the agents, phone lines and document readers that large companies trust with real work.
          </p>
          <p className="half-actions">
            <a className="block-btn dark" href="#work">See the work</a>
            <a className="bar-link" href="#ask">Talk to me</a>
          </p>
        </div>

        <div className="half half-drawing" ref={drawing}>
          <p className="half-words">
            <span>NSM</span> <span>Labs</span>
          </p>
          <img src="/art/drawing.webp" width={1256} height={1598} alt="The same picture as a cartoon" />
          <p className="half-lead big-text">
            The home of my own products: a clinic receptionist, a contract reviewer and a cost controller. All open to try.
          </p>
          <p className="half-actions">
            <a className="block-btn" href={PROFILE.studio} target="_blank" rel="noopener noreferrer">Visit NSM Labs</a>
            <a className="bar-link" href={PROFILE.upwork} target="_blank" rel="noopener noreferrer">See my Upwork</a>
          </p>
        </div>

        <div className="split-line" aria-hidden="true" />
      </div>
    </section>
  );
}
