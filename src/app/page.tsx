import React from "react";
import Link from "next/link";
import "./home.css";
import { DEMOS, PLACES, RESEARCH, RESULTS, RULES, SERVICES, STORY } from "@/data/home";
import { Hero } from "@/components/home/Hero";
import { Wheel } from "@/components/home/Wheel";
import { Desk } from "@/components/home/Desk";
import { EasyOnes, Letter } from "@/components/home/Ask";
import { WantLink } from "@/components/home/WantLink";

const isOutside = (href: string) => href.startsWith("http");
const outside = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="places" aria-label="Where I have worked and studied">
        <ul>
          {PLACES.map((place) => (
            <li key={place.name}>
              <span className={place.word ? "places-mark has-word" : "places-mark"}>
                <img src={place.logo} alt={place.word ? "" : place.name} />
                {place.word && <b>{place.word}</b>}
              </span>
              <span>{place.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="results" id="results">
        <h2>What it changed.</h2>
        <dl>
          {RESULTS.map((row) => (
            <div key={row.number}>
              <dt>{row.number}</dt>
              <dd>
                <p className="big-text">{row.text}</p>
                <p className="small-text">
                  {row.href ? <a href={row.href} {...outside}>{row.source}</a> : row.source}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Wheel />
      <Desk />

      <section className="rules" aria-label="What a client says, and how I build">
        {RULES.map((rule) => (
          <figure key={rule.name}>
            <blockquote>{rule.text}</blockquote>
            <figcaption>
              <b>{rule.name}</b> {rule.where}
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="offer" id="services">
        <h2>
          Three things
          <br />
          I can build you
        </h2>
        {SERVICES.map((service) => (
          <article key={service.title}>
            <h3>{service.title}</h3>
            <div>
              <p className="big-text">{service.text}</p>
              <dl>
                {service.proof.map(([who, what]) => (
                  <div key={who}>
                    <dt>{who}</dt>
                    <dd>{what}</dd>
                  </div>
                ))}
              </dl>
              <WantLink want={service.want}>Talk about this</WantLink>
            </div>
          </article>
        ))}
      </section>

      <section className="story" id="story">
        <h2>From a campus in Mianwali to phone lines in Kuwait.</h2>
        <ol>
          {STORY.map((step) => (
            <li key={step.year}>
              <b>{step.year}</b>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
        <p className="ask-row">
          <Link className="bar-link" href="/about">Read the full story</Link>
          <Link className="bar-link" href="/work">See every project</Link>
        </p>
      </section>

      <section className="findings" id="research">
        <h2>And the research side.</h2>
        <ul>
          {RESEARCH.map((item) => (
            <li key={item.title}>
              <a href={item.href} {...(isOutside(item.href) ? outside : {})}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="findings-real">
                  {item.real}
                  <span>
                    {item.where} <b>{item.mark}</b>
                  </span>
                </p>
              </a>
            </li>
          ))}
        </ul>
        <Link className="bar-link" href="/research">More about the research</Link>
      </section>

      <section className="demos">
        <h2>Don’t take my word for it.</h2>
        <ul>
          {DEMOS.map((demo) => (
            <li key={demo.title}>
              <a href={demo.href} {...(isOutside(demo.href) ? outside : {})}>
                <h3>{demo.title}</h3>
                <p>{demo.text}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="ask-row">
          <a className="block-btn" href={DEMOS[0].href} {...outside}>Open a demo</a>
          <Link className="bar-link" href="/work">All case studies</Link>
        </p>
      </section>

      <EasyOnes />
      <Letter />
    </>
  );
}
