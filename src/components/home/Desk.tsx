"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { DESK } from "@/data/home";
import { fillLetter, prefersCalm } from "./scroll";

const NOTE = "Made-up examples. The way of working is real.";
type Reply = "none" | "typing" | "sent";

export function Desk() {
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0); // remounts the chat so its entrance replays
  const [started, setStarted] = useState(0); // steps shown
  const [done, setDone] = useState(0); // steps ticked
  const [choice, setChoice] = useState<number | null>(null);
  const [reply, setReply] = useState<Reply>("none");
  const job = DESK[index];

  const later = (ms: number, run: () => void) => {
    timers.current.push(window.setTimeout(run, prefersCalm() ? 0 : ms));
  };
  const clear = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const play = useCallback((next: number) => {
    clear();
    setIndex(next);
    setRound((r) => r + 1);
    setStarted(0);
    setDone(0);
    setChoice(null);
    setReply("none");
    DESK[next].steps.forEach((_, i) => {
      later(900 + i * 850, () => setStarted(i + 1));
      later(900 + (i + 1) * 850, () => setDone(i + 1));
    });
  }, []);

  useEffect(() => {
    const target = box.current;
    if (!target) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        play(0);
      },
      { rootMargin: "0px 0px -25%" },
    );
    watch.observe(target);
    return () => {
      watch.disconnect();
      clear();
    };
  }, [play]);

  const choose = (i: number) => {
    setChoice(i);
    setReply("typing");
    later(800, () => setReply("sent"));
  };

  const picked = choice === null ? null : job.choices[choice];

  return (
    <section className="try" id="try">
      <div className="try-text">
        <h2>You make the call.</h2>
        <p className="big-text">
          This is how my agents work. They do the reading and the checking. Then they stop, and ask you the one thing that is yours to decide.
        </p>
        <div className="picks" role="group" aria-label="Pick a team">
          {DESK.map((d, i) => (
            <button key={d.name} type="button" aria-pressed={i === index} onClick={() => play(i)}>
              {d.name}
            </button>
          ))}
        </div>
      </div>

      <div className="desk" ref={box}>
        <div className="desk-chat" aria-live="polite" key={round}>
          <p className="bubble from-them">
            <b>{job.who}</b>
            {job.message}
          </p>
          {reply === "typing" && <p className="bubble from-us">…</p>}
          {reply === "sent" && picked && (
            <p className="bubble from-us">
              <b>Your business</b>
              {picked.reply}
            </p>
          )}
        </div>

        <div className="desk-agent">
          <ol>
            {job.steps.slice(0, started).map((step, i) => (
              <li key={`${round}-${i}`} className={i < done ? "is-done" : undefined}>{step}</li>
            ))}
          </ol>
          {done === job.steps.length && (
            <div className="desk-ask">
              {picked ? (
                <p>You said: {picked.say.toLowerCase()}.</p>
              ) : (
                <>
                  <p>{job.ask}</p>
                  <div>
                    {job.choices.map((c, i) => (
                      <button key={c.say} type="button" onClick={() => choose(i)}>{c.say}</button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <p className="desk-foot">
          <span>{reply === "sent" && picked ? `${picked.after} You tapped once.` : NOTE}</span>
          <a
            className="bar-link"
            href="#ask"
            onClick={() => fillLetter({ business: job.letter, pain: "work like that one", want: "build an AI agent" })}
          >
            I want this one
          </a>
        </p>
      </div>
    </section>
  );
}
