"use client";

import { useEffect, useState } from "react";

type ConsentChoice = "accepted" | "rejected";
const storageKey = "winsignal-consent-v1";

export function ConsentBanner() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === "accepted" || saved === "rejected") setChoice(saved);
    } catch {
      // Storage can be unavailable in privacy-restricted browser contexts.
    } finally {
      setHydrated(true);
    }
  }, []);

  function choose(nextChoice: ConsentChoice) {
    try {
      window.localStorage.setItem(storageKey, nextChoice);
    } catch {
      // The local UI still dismisses for this visit when storage is unavailable.
    }
    setChoice(nextChoice);
  }

  if (!hydrated || choice) return null;
  return <aside className="consent-banner" aria-label="Privacy choices"><p><strong>Privacy, by default.</strong> WinSignal does not initialize analytics or tracking before you choose. This prototype currently uses no analytics.</p><div><button type="button" onClick={() => choose("rejected")}>Reject</button><button type="button" onClick={() => choose("accepted")}>Accept</button></div></aside>;
}
