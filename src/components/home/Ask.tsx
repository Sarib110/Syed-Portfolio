"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ANSWERS, WANTS } from "@/data/home";
import { PROFILE } from "@/data/portfolio";
import { LETTER_EVENT, type LetterFill } from "./scroll";

export function EasyOnes() {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <section className="easy" id="easy">
      <img src="/art/drawing.webp" width={1256} height={1598} alt="Cartoon Sarib, arms crossed" loading="lazy" />
      <div>
        <h2>Ask the drawing the easy ones.</h2>
        <div className="easy-thread" aria-live="polite" key={picked ?? "start"}>
          {picked === null ? (
            <p className="bubble from-us">I’m the cartoon. I know six things. Try me.</p>
          ) : (
            <>
              <p className="bubble from-them">{ANSWERS[picked][0]}</p>
              <p className="bubble from-us">{ANSWERS[picked][1]}</p>
            </>
          )}
        </div>
        <div className="picks">
          {ANSWERS.map(([question], i) => (
            <button key={question} type="button" onClick={() => setPicked(i)}>{question}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

const useBrowserLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;
const EMPTY = { name: "", business: "", pain: "", want: WANTS[0] };
type Field = keyof typeof EMPTY;

export function Letter() {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [note, setNote] = useState("This opens your own email app with the letter inside. Nothing is saved here.");

  // Each gap is as wide as the words in it.
  const fit = useCallback(() => {
    const pen = document.createElement("canvas").getContext("2d");
    if (!pen || !form.current) return;
    form.current.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select").forEach((box) => {
      const style = getComputedStyle(box);
      const words = box.value || (box instanceof HTMLInputElement ? box.placeholder : "");
      const size = Number.parseFloat(style.fontSize);
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      box.style.width = `${pen.measureText(words).width + size * (0.48 - words.length * 0.03)}px`;
    });
  }, []);

  useBrowserLayout(fit, [values, fit]);
  useEffect(() => {
    document.fonts.ready.then(fit);
    const onFill = (event: Event) => setValues((old) => ({ ...old, ...(event as CustomEvent<LetterFill>).detail }));
    window.addEventListener("resize", fit);
    window.addEventListener(LETTER_EVENT, onFill);
    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener(LETTER_EVENT, onFill);
    };
  }, [fit]);

  const set = (field: Field) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((old) => ({ ...old, [field]: event.target.value }));

  const letter = `Hi Sarib, I'm ${values.name.trim()} and I work with ${values.business.trim()}. What slows us down is ${values.pain.trim()}. I'd like you to ${values.want}.`;

  const isReady = () => {
    const gap = (["name", "business", "pain"] as const).find((field) => !values[field].trim());
    if (!gap) return true;
    setNote("One gap is still empty.");
    (form.current?.elements.namedItem(gap) as HTMLInputElement | null)?.focus();
    return false;
  };

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isReady()) return;
    const subject = `${values.business.trim()}: ${values.want}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(letter)}`;
    setNote(`If no email window opened, write to ${PROFILE.email}.`);
  };

  const copy = async () => {
    if (!isReady()) return;
    window.open(PROFILE.linkedin, "_blank", "noopener");
    try {
      await navigator.clipboard.writeText(letter);
      setNote("Copied. Paste it into a LinkedIn message.");
    } catch {
      setNote(`Your browser didn’t let me copy it. Here it is: ${letter}`);
    }
  };

  return (
    <section className="ask" id="ask">
      <h2>Ask me the hard one.</h2>
      <form ref={form} onSubmit={send}>
        <p className="ask-letter">
          Hi Sarib, I’m{" "}
          <input name="name" aria-label="Your name" placeholder="your name" autoComplete="name" size={10} value={values.name} onChange={set("name")} />{" "}
          and I work with{" "}
          <span>
            <input name="business" aria-label="Your business" placeholder="a bank, a building firm" size={20} value={values.business} onChange={set("business")} />.
          </span>{" "}
          What slows us down is{" "}
          <span>
            <input name="pain" aria-label="What slows you down" placeholder="checking every contract" size={22} value={values.pain} onChange={set("pain")} />.
          </span>{" "}
          I’d like you to{" "}
          <span>
            <select name="want" aria-label="What you want" value={values.want} onChange={set("want")}>
              {WANTS.map((want) => (
                <option key={want}>{want}</option>
              ))}
            </select>
            .
          </span>
        </p>
        <p className="ask-row">
          <button className="block-btn dark" type="submit">Send it by email</button>
          <button className="bar-link" type="button" onClick={copy}>Copy it and open LinkedIn</button>
        </p>
        <p className="small-text" aria-live="polite">{note}</p>
      </form>
      <div className="queue">
        <b aria-hidden="true">You</b>
        <img
          src="/art/crowd.webp"
          width={2200}
          height={633}
          alt="A nurse, a site engineer, a call agent, a baker, a lawyer, a student, a shop owner, a rider and a shopkeeper look up. There is one free place between them."
          loading="lazy"
        />
      </div>
    </section>
  );
}
