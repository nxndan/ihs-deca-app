"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Cluster } from "@/data/resources";
import { ResourceBlocks } from "@/components/resources/resource-blocks";

export function ClusterView({ cluster }: { cluster: Cluster }) {
  const params = useSearchParams();
  const requested = params.get("sub");
  const initial =
    cluster.subtabs.find((s) => s.id === requested)?.id ??
    cluster.subtabs[0].id;
  const [active, setActive] = useState<string>(initial);

  const current =
    cluster.subtabs.find((s) => s.id === active) ?? cluster.subtabs[0];

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <header className="page-head">
        <p className="text-sm text-muted-foreground">Competition resources</p>
        <h1 className="page-title mt-2">{cluster.title}</h1>
        <p className="page-lede">{cluster.blurb}</p>
      </header>

      {/* Cluster intro (always visible) */}
      {cluster.intro && cluster.intro.length > 0 && (
        <div className="mb-10">
          <ResourceBlocks blocks={cluster.intro} />
        </div>
      )}

      {/* Subtab switcher */}
      <div role="tablist" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-border">
        {cluster.subtabs.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active === s.id}
            onClick={() => setActive(s.id)}
            className={cn(
              "-mb-px min-h-11 border-b-2 text-[0.9375rem] font-medium transition-colors",
              active === s.id
                ? "border-royal-bright text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Active subtab content */}
      <ResourceBlocks blocks={current.blocks} />
    </div>
  );
}
