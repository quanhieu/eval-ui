// @ts-nocheck
"use client";
import type { ComponentType } from "react";
import { FF_ENTRIES, FF_DOCS } from "./ff";

export const exampleKey = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function ffModule(slug: string): { Playground: ComponentType; examples: Record<string, ComponentType> } | null {
  const entry = FF_ENTRIES.find((e) => e.id === slug);
  if (!entry) return null;
  const examples: Record<string, ComponentType> = {};
  for (const ex of FF_DOCS[slug]?.examples ?? []) {
    const C = () => ex.render();
    C.displayName = `Example(${ex.title})`;
    examples[exampleKey(ex.title)] = C;
  }
  return { Playground: entry.Demo, examples };
}
export const FF_IDS: string[] = FF_ENTRIES.map((e) => e.id);
