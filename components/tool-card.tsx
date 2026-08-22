import Link from "next/link";
import { ScoreBadge } from "@/components/score-badge";
import type { ToolView } from "@/app/data";

export function ToolCard({ tool, index = 0 }: { tool: ToolView; index?: number }) {
  return (
    <article className="tool-card" style={{ "--delay": `${index * 45}ms` } as React.CSSProperties}>
      <div className="tool-card-top">
        <span className="category-pill">{tool.category}</span>
        <ScoreBadge score={tool.trustScore} compact />
      </div>
      <div className="tool-card-body">
        <h3><Link href={`/tools/${encodeURIComponent(tool.slug)}`}>{tool.name}</Link></h3>
        <p>{tool.tagline}</p>
      </div>
      <div className="tool-card-tags">
        <span>{tool.pricing}</span>
        {tool.openSource && <span className="open-tag">Open source</span>}
      </div>
      <div className="tool-card-bottom">
        <span>Reviewed {tool.updated}</span>
        <Link href={`/tools/${encodeURIComponent(tool.slug)}`} aria-label={`View ${tool.name}`}>View <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
