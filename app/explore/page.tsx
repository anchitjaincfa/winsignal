import type { Metadata } from "next";
import { ExploreClient } from "@/components/explore-client";
import { catalogTools } from "@/app/data";

export const metadata: Metadata = { title: "Explore Windows utilities", description: "Browse Windows utilities by category, capability, and trust signal." };

export default function ExplorePage() {
  return <><section className="page-intro container"><p className="eyebrow">Utility directory</p><h1>Explore without the <em>guesswork.</em></h1><p>Every profile puts the practical details and the caveats in the same place.</p></section><section className="container explore-section"><ExploreClient tools={catalogTools} /></section></>;
}
