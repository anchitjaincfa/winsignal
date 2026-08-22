import Link from "next/link";

const nav = [
  ["Explore", "/explore"],
  ["Compare", "/compare"],
  ["Issues", "/issues"],
  ["About", "/about"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="WinSignal home">
          <span className="brand-mark" aria-hidden="true"><i /> <i /> <i /></span>
          <span>Win<span>Signal</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link className="button button-small header-cta" href="/submit">Submit a tool <span aria-hidden="true">↗</span></Link>
        <details className="mobile-nav">
          <summary aria-label="Open navigation">Menu <span aria-hidden="true">+</span></summary>
          <nav aria-label="Mobile navigation">
            {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <Link href="/submit">Submit a tool</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
