"use client";

import React from "react";
import { fillLetter } from "./scroll";

/** Jumps to the letter with the last gap already filled in. */
export function WantLink({ want, children }: { want: string; children: React.ReactNode }) {
  return (
    <a className="block-btn dark" href="#ask" onClick={() => fillLetter({ want })}>
      {children}
    </a>
  );
}
