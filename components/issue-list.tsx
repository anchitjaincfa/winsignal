import Link from "next/link";
import type { IssueView } from "@/app/data";

export function IssueList({ issues, limit }: { issues: IssueView[]; limit?: number }) {
  const displayed = typeof limit === "number" ? issues.slice(0, limit) : issues;
  return (
    <div className="issue-list">
      {displayed.map((issue) => <article className="issue-row" key={issue.id}>
        <span className={`severity-dot severity-${issue.severity}`} aria-label={`${issue.severity} severity`} />
        <div className="issue-main"><div className="issue-title"><h3><Link href={`/issues/${encodeURIComponent(issue.id)}`}>{issue.title}</Link></h3><span className={`severity-label severity-${issue.severity}`}>{issue.severity}</span></div><p>{issue.summary}</p><div className="issue-meta"><span>{issue.toolSlug ? <Link href={`/tools/${encodeURIComponent(issue.toolSlug)}`}>{issue.toolName}</Link> : issue.toolName}</span><span>Updated {issue.updated}</span></div></div>
        <span className="status-pill">{issue.status}</span>
      </article>)}
    </div>
  );
}
