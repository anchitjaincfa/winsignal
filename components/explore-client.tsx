"use client";

import { useMemo, useState } from "react";
import { ToolCard } from "@/components/tool-card";
import type { ToolView } from "@/app/data";

export function ExploreClient({ tools }: { tools: ToolView[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<"signal" | "name">("signal");
  const categories = ["All", ...Array.from(new Set(tools.map((tool) => tool.category))).sort()];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = tools.filter((tool) => {
      const searchable = [tool.name, tool.tagline, tool.description, tool.category, ...tool.features].join(" ").toLowerCase();
      return (category === "All" || tool.category === category) && (!normalized || searchable.includes(normalized));
    });
    return result.sort((a, b) => sort === "signal" ? b.trustScore - a.trustScore : a.name.localeCompare(b.name));
  }, [category, query, sort, tools]);

  return (
    <div>
      <section className="explore-controls" aria-label="Tool filters">
        <label className="search-field"><span aria-hidden="true">⌕</span><span className="sr-only">Search tools</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search utilities, capabilities, categories…" /></label>
        <div className="filter-row">
          <div className="filter-pills" aria-label="Filter by category">
            {categories.map((item) => <button type="button" key={item} className={category === item ? "is-active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <label className="select-field"><span className="sr-only">Sort tools</span><select value={sort} onChange={(event) => setSort(event.target.value as "signal" | "name")}><option value="signal">Highest signal</option><option value="name">A–Z</option></select></label>
        </div>
      </section>
      <div className="results-meta"><span><strong>{filtered.length}</strong> utilities in view</span><span>Scores reflect the latest review, not paid placement.</span></div>
      {filtered.length ? <div className="tool-grid">{filtered.map((tool, index) => <ToolCard key={tool.id} tool={tool} index={index} />)}</div> : <div className="empty-state"><span aria-hidden="true">◌</span><h2>No exact signal yet</h2><p>Try another term or clear the category filter.</p><button type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button></div>}
    </div>
  );
}
