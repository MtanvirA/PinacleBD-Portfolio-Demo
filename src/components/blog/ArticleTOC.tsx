"use client";

import { useEffect, useState } from "react";
import type { ArticleSection } from "@/content/articles";
import { cn } from "@/lib/utils";

interface ArticleTOCProps {
  sections: readonly ArticleSection[];
}

export function ArticleTOC({ sections }: ArticleTOCProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { threshold: 0.2, rootMargin: "-20% 0px -55% 0px" },
    );

    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  return (
    <>
      {/* Mobile / Tablet Compact TOC */}
      <details
        data-cursor-effect="off"
        className="mb-8 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 lg:hidden"
      >
        <summary className="cursor-pointer font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]">
          In this article ({sections.length})
        </summary>
        <ol className="mt-3 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-sm">
          {sections.map((section, idx) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex items-baseline gap-2 text-[var(--text-muted)] hover:text-[var(--color-forest)]"
              >
                <span className="font-mono text-xs text-[var(--color-orange)]">
                  0{idx + 1}
                </span>
                <span>{section.heading}</span>
              </a>
            </li>
          ))}
        </ol>
      </details>

      {/* Desktop Sticky TOC */}
      <aside
        data-cursor-effect="off"
        className="sticky top-28 hidden lg:col-span-4 lg:block"
      >
        <div className="rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6">
          <p className="type-label text-[var(--color-orange)]">
            Contents
          </p>
          <nav aria-label="Table of contents" className="mt-4">
            <ol className="space-y-2.5 text-sm">
              {sections.map((section, idx) => {
                const isActive = section.id === activeId;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={cn(
                        "flex items-baseline gap-2.5 border-l-2 py-1 pl-3 transition-colors",
                        isActive
                          ? "border-[var(--color-orange)] font-semibold text-[var(--color-forest)]"
                          : "border-transparent text-[var(--text-muted)] hover:text-[var(--color-forest)]",
                      )}
                    >
                      <span className="font-mono text-[11px] text-[var(--color-orange)]">
                        0{idx + 1}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </aside>
    </>
  );
}
