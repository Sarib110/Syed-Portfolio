"use client";

import React, { useRef, useState } from "react";
import { RecognitionItem } from "@/data/portfolio";
import { ArrowUpRight, CloseIcon, ExpandIcon } from "./Icons";

export function RecognitionGrid({ items }: { items: RecognitionItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<RecognitionItem | null>(null);

  const openModal = (item: RecognitionItem) => {
    setActive(item);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
    setActive(null);
  };

  return (
    <>
      <div className="achs">
        {items.map((item, idx) => (
          <article
            key={item.id}
            className="ach"
            data-reveal=""
            style={{ "--delay": `${idx * 0.06}s` } as React.CSSProperties}
          >
            <div className="ach-media" style={{ background: item.tint, padding: 0 }}>
              <img
                src={item.cover}
                alt={item.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <span className="ach-rank">{item.rank}</span>
              <button
                type="button"
                className="ach-zoom"
                aria-label={`Inspect ${item.title}`}
                onClick={() => openModal(item)}
              >
                <ExpandIcon size={14} />
              </button>
            </div>

            <div className="ach-body">
              <div className="ach-event">{item.event}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div
                className="ach-foot"
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}
              >
                <span>{item.venue}</span>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      fontWeight: 650,
                      color: "var(--accent)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <span>{item.linkLabel || "Read Paper"}</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="zoom"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        {active && (
          <div className="zoom-card">
            <button type="button" className="zoom-close" onClick={closeModal} aria-label="Close">
              <CloseIcon size={18} />
            </button>
            <div
              style={{
                borderRadius: 18,
                overflow: "hidden",
                marginBottom: 20,
                aspectRatio: "16 / 9",
              }}
            >
              <img
                src={active.cover}
                alt={active.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="ach-event" style={{ marginBottom: 8 }}>
              {active.event}
            </div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: 12 }}>{active.title}</h3>
            <p style={{ color: "var(--ink-2)", lineHeight: 1.65, margin: "0 0 16px" }}>
              {active.details}
            </p>
            <div
              className="ach-foot"
              style={{
                fontSize: "0.88rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <span>{active.venue}</span>
              {active.url && (
                <a
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink btn-sm"
                >
                  <span>{active.linkLabel || "Read Paper"}</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
