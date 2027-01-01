"use client";

import { GLOSSARY } from "../lib/glossary.mjs";

export default function TermHint({ term, open, onToggle }) {
  const text = GLOSSARY[term];
  if (!text) return term;

  return (
    <button
      type="button"
      className="term-btn"
      aria-expanded={open}
      aria-controls="termo-aberto"
      onClick={() => onToggle(term)}
    >
      {term}
      <span className="term-mark" aria-hidden="true">
        ?
      </span>
      <span className="sr-only">. Ver significado</span>
    </button>
  );
}
