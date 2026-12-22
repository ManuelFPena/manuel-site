"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProjectCard } from "@/content/projects";
import { kindLabel, type ProjectKind } from "@/content/kinds";
import { Mat } from "./Mat";
import { ProjectCover } from "./ProjectCover";
import { Text } from "./Text";

type Filter = "all" | ProjectKind | "geospatial";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "work", label: "Work" },
  { value: "personal", label: "Personal" },
  { value: "geospatial", label: "Geospatial" },
];

const matches = (p: ProjectCard, f: Filter) =>
  f === "all" ? true : f === "geospatial" ? Boolean(p.geospatial) : p.kind === f;

/**
 * Selected work as a grid of framed covers: two columns on desktop, one on phones.
 * Each card: cover, kind label and year, title, one line, "View project".
 */
export function ProjectGrid({
  projects,
  showFilter = false,
  headingLevel = "h3",
}: {
  projects: ProjectCard[];
  showFilter?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => matches(p, filter));
  const Heading = headingLevel;

  return (
    <div>
      {showFilter && (
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const count = projects.filter((p) => matches(p, f.value)).length;
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.value)}
                className={`rounded-sm border px-3 py-1.5 text-xs transition-colors ${
                  active ? "border-ink bg-ink text-bg" : "border-rule text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {f.label} <span className="opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
      )}
      {showFilter && (
        <p className="sr-only" aria-live="polite">
          {`Showing ${visible.length} ${visible.length === 1 ? "project" : "projects"}`}
        </p>
      )}

      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-12">
        {visible.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}/`} className="group block">
              <Mat className="transition-colors group-hover:border-ink">
                <div className="overflow-hidden">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                    <ProjectCover project={p} priority={i < 2} />
                  </div>
                </div>
              </Mat>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <span className={`eyebrow ${p.kind === "personal" ? "text-accent" : ""}`}>{kindLabel[p.kind]}</span>
                {p.year && (
                  <span className="eyebrow shrink-0">
                    <Text value={p.year} />
                  </span>
                )}
              </div>
              <Heading className="display mt-2 text-2xl leading-[1.15] transition-colors group-hover:text-accent sm:text-3xl">
                {p.title}
              </Heading>
              <p className="mt-1.5 max-w-[48ch] text-base-sm leading-relaxed text-muted">{p.summary}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-ink">
                <span className="link-underline pb-0.5">View project</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
