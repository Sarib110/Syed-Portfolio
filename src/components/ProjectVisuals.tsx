import React from "react";

// One wide illustration per project, all in the style of the home page.
const PICTURES: Record<string, { file: string; alt: string }> = {
  sitemargin: { file: "sitemargin", alt: "Sarib and a robot in a hard hat holding up a cost chart on a building site" },
  mithaq: { file: "mithaq", alt: "Sarib and a robot checking a contract in English and Arabic with a magnifying glass" },
  kora: { file: "kora", alt: "A robot with a headset running a telephone switchboard while Sarib waves" },
  "nebras-ai": { file: "nebras", alt: "Sarib conducting twelve robots, with one cable joining two clouds" },
  "veloq-procurement": { file: "procurement", alt: "A robot machine sorting papers on a conveyor belt while Sarib drinks coffee" },
  "spree-ai": { file: "spree", alt: "A robot at a cash register printing a long bill that Sarib is reading" },
};

export function ProjectPicture({ slug, eager = false }: { slug: string; eager?: boolean }) {
  const picture = PICTURES[slug];
  if (!picture) return null;
  return (
    <img
      src={`/art/scenes/${picture.file}.webp`}
      width={1600}
      height={1000}
      alt={picture.alt}
      loading={eager ? "eager" : "lazy"}
    />
  );
}
