"use client";

import { useState } from "react";
import type { ToolView } from "@/app/data";

export function ComparePicker({ tools, selectedIds }: { tools: ToolView[]; selectedIds: string[] }) {
  const [selected, setSelected] = useState<string[]>(selectedIds);
  function toggle(id: string) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length >= 3 ? current : [...current, id]);
  }
  return (
    <form className="compare-picker" action="/compare" method="get">
      <div><p className="eyebrow">Build a comparison</p><h2>Choose up to three utilities</h2><p>Only listed WinSignal profiles can be compared. Your selection stays in the URL.</p></div>
      <div className="picker-list">
        {tools.map((tool) => {
          const checked = selected.includes(tool.id);
          return <label key={tool.id} className={checked ? "is-selected" : ""}><input type="checkbox" name="ids" value={tool.id} checked={checked} onChange={() => toggle(tool.id)} /><span className="picker-check" aria-hidden="true">{checked ? "✓" : ""}</span><span><strong>{tool.name}</strong><small>{tool.category} · {tool.trustScore} signal</small></span></label>;
        })}
      </div>
      <div className="picker-actions"><span>{selected.length}/3 selected</span><button className="button" type="submit" disabled={selected.length < 2}>Compare selected <span aria-hidden="true">→</span></button></div>
    </form>
  );
}
