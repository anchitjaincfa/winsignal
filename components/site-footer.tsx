import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" href="/" aria-label="WinSignal home">
            <span className="brand-mark" aria-hidden="true"><i /> <i /> <i /></span>
            <span>Win<span>Signal</span></span>
          </Link>
          <p>Trust-first discovery for Windows utilities. Useful software, evaluated in the open.</p>
        </div>
        <div className="footer-links">
          <div><span>Discover</span><Link href="/explore">Browse tools</Link><Link href="/compare">Compare</Link><Link href="/issues">Issue tracker</Link></div>
          <div><span>Project</span><Link href="/about">About</Link><Link href="/policy">Policies</Link><Link href="/submit">Submit a tool</Link></div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} WinSignal</span><span>Built for clearer software choices.</span></div>
    </footer>
  );
}
