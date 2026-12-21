import type { Metadata } from "next";
import Link from "next/link";
import { GENERAL, CLUSTERS } from "@/data/resources";
import { ResourceBlocks } from "@/components/resources/resource-blocks";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Competition resources for Independence DECA: roleplays, principles, prepared events, and online events.",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12">
      {/* Header */}
      <header className="page-head !mb-0">
        <h1 className="page-title">Competition resources</h1>
        <p className="page-lede">{GENERAL.blurb}</p>
      </header>

      {/* General info */}
      <ResourceBlocks blocks={GENERAL.blocks} />

      {/* Cluster cards */}
      <section>
        <h2 className="section-title border-b border-border pb-3">
          Browse by cluster
        </h2>
        <div className="divide-y divide-border">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/resources/${c.slug}`}
              className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
            >
              <span>
                <span className="block text-lg font-semibold text-foreground underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-royal-bright">
                  {c.title}
                </span>
                <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                  {c.blurb}
                </span>
              </span>
              <span className="text-sm text-muted-foreground">
                Password required
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
