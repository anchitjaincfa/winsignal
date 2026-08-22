"use client";

import { useState } from "react";

export function SubmitForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <div className="submit-success" role="status"><span aria-hidden="true">✓</span><h2>Submission queued for review</h2><p>Thanks for helping make Windows software easier to evaluate. This prototype records the interaction locally; the production intake will be connected before launch.</p><button type="button" className="button button-ghost" onClick={() => setSent(false)}>Submit another</button></div>;
  return <form className="submit-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
    <div className="form-row"><label>Tool name<input name="name" required placeholder="e.g. Everything" /></label><label>Website<input name="url" type="url" required placeholder="https://…" /></label></div>
    <label>What does it do?<textarea name="description" required rows={4} placeholder="A concise description of the utility and who it helps." /></label>
    <div className="form-row"><label>Category<select name="category" defaultValue=""><option value="" disabled>Select one</option><option>System & performance</option><option>Files & storage</option><option>Privacy & security</option><option>Productivity</option><option>Developer tools</option><option>Other</option></select></label><label>Pricing<select name="pricing" defaultValue=""><option value="" disabled>Select one</option><option>Free</option><option>Freemium</option><option>Paid</option><option>Open source</option></select></label></div>
    <label>Why should we review it? <span>Optional</span><textarea name="notes" rows={3} placeholder="What makes this useful, different, or worth a closer look?" /></label>
    <div className="form-actions"><p>By submitting, you agree not to misrepresent affiliation or submit harmful software.</p><button className="button" type="submit">Send for review <span aria-hidden="true">→</span></button></div>
  </form>;
}
