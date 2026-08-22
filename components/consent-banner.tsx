"use client";

import { useState } from "react";

export function ConsentBanner() {
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);
  if (choice) return null;
  return <aside className="consent-banner" aria-label="Privacy choices"><p><strong>Privacy, by default.</strong> WinSignal does not initialize analytics or tracking before you choose. This prototype currently uses no analytics.</p><div><button type="button" onClick={() => setChoice("rejected")}>Reject</button><button type="button" onClick={() => setChoice("accepted")}>Accept</button></div></aside>;
}
