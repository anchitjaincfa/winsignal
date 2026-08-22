import Link from "next/link";
import { IssueList } from "@/components/issue-list";
import { ToolCard } from "@/components/tool-card";
import { catalogIssues, catalogTools } from "@/app/data";

export default function HomePage() {
  const featured = [...catalogTools].sort((a, b) => b.trustScore - a.trustScore).slice(0, 6);
  const categories = Array.from(new Set(catalogTools.map((tool) => tool.category))).slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> The Windows utility signal, not the noise</p>
            <h1>Find software you can <em>actually trust.</em></h1>
            <p className="hero-lede">WinSignal makes Windows utilities easier to choose—clear reviews, visible trade-offs, and a living record of issues worth knowing.</p>
            <div className="hero-actions"><Link className="button" href="/explore">Explore utilities <span aria-hidden="true">→</span></Link><Link className="text-link" href="/about">How we review <span aria-hidden="true">↗</span></Link></div>
            <div className="hero-proof"><div><strong>{catalogTools.length || "—"}</strong><span>utilities tracked</span></div><div><strong>0</strong><span>paid rankings</span></div><div><strong>100%</strong><span>public criteria</span></div></div>
          </div>
          <div className="signal-panel" aria-label="WinSignal review criteria">
            <div className="signal-panel-head"><span className="live-dot" /> Live signal feed <small>UPDATED DAILY</small></div>
            <div className="signal-radar"><div className="radar-rings" /><div className="radar-center"><strong>TRUST</strong><span>is observable</span></div><i className="radar-point one" /><i className="radar-point two" /><i className="radar-point three" /></div>
            <div className="signal-measures"><span><i /> Transparency</span><span><i /> Maintenance</span><span><i /> User control</span></div>
          </div>
        </div>
      </section>
      <section className="category-strip"><div className="container"><p>Explore by intent</p><div>{categories.map((category, index) => <Link key={category} href={`/explore?q=${encodeURIComponent(category)}`}><span>0{index + 1}</span>{category}<b aria-hidden="true">↗</b></Link>)}</div></div></section>
      <section className="section container"><div className="section-heading"><div><p className="eyebrow">Start here</p><h2>High-signal utilities</h2><p>Strong practical value, with the context to decide if they fit your setup.</p></div><Link className="text-link" href="/explore">See all utilities <span aria-hidden="true">→</span></Link></div><div className="tool-grid">{featured.map((tool, index) => <ToolCard tool={tool} index={index} key={tool.id} />)}</div></section>
      <section className="trust-band"><div className="container trust-grid"><div><p className="eyebrow">A different kind of directory</p><h2>Advice should show its work.</h2></div><div className="principles"><article><span>01</span><h3>No paid positioning</h3><p>Visibility is earned by usefulness and evidence—not a marketing budget.</p></article><article><span>02</span><h3>Trade-offs included</h3><p>Every profile makes room for limits, caveats, and the context behind a score.</p></article><article><span>03</span><h3>Issues stay visible</h3><p>Open questions and resolved reports are part of the product record.</p></article></div></div></section>
      <section className="section container issue-preview"><div className="section-heading"><div><p className="eyebrow">Accountability log</p><h2>Recent issue activity</h2></div><Link className="text-link" href="/issues">View tracker <span aria-hidden="true">→</span></Link></div>{catalogIssues.length ? <IssueList issues={catalogIssues} limit={3} /> : <div className="empty-inline">Issue reports will appear here as profiles are reviewed.</div>}</section>
      <section className="cta-section"><div className="container cta-card"><div><p className="eyebrow">Help improve the map</p><h2>Know a utility worth signaling?</h2><p>Send it our way. We review products, not pitches.</p></div><Link className="button" href="/submit">Submit a tool <span aria-hidden="true">→</span></Link></div></section>
    </>
  );
}
