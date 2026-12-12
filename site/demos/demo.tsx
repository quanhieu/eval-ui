"use client";
import { Component, lazy, Suspense, useEffect, useState, type ComponentType, type ReactNode } from "react";
import { LOADERS } from "./loaders";

export type DemoModule = { Playground: ComponentType; examples?: Record<string, ComponentType> };

const cache = new Map<string, ComponentType>();
function get(slug: string, id: string) {
  const key = `${slug}:${id}`;
  let C = cache.get(key);
  if (!C) {
    const load = LOADERS[slug];
    C = lazy(async () => {
      const ff = (await import("./ff-adapter")).ffModule(slug);
      if (!ff && !load) return { default: () => <div className="eu-demo-missing">NO DEMO · {slug}</div> };
      const m = (ff ?? (await load!())) as DemoModule;
      const Found = id === "__main" ? m.Playground : m.examples?.[id];
      return { default: Found ?? (() => <div className="eu-demo-missing">NO DEMO · {slug}/{id}</div>) };
    });
    cache.set(key, C);
  }
  return C;
}

class Boundary extends Component<{ children: ReactNode; label: string }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) return <div className="eu-demo-missing">DEMO ERROR · {this.props.label}: {this.state.error.message}</div>;
    return this.props.children;
  }
}

/** Renders one demo of a component page, on the client only (canvas, WebGPU, timers). */
export function Demo({ slug, id }: { slug: string; id: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="eu-demo-loading" />;
  const C = get(slug, id);
  return (
    <Boundary label={`${slug}/${id}`}>
      <Suspense fallback={<div className="eu-demo-loading" />}>
        <C />
      </Suspense>
    </Boundary>
  );
}
