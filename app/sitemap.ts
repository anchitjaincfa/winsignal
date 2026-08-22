import type { MetadataRoute } from "next";
import { issues, tools } from "@/lib/catalog";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://winsignal.vercel.app";
const fallbackTimestamp = new Date("2026-08-21T00:00:00.000Z");
function timestamp(value: string | undefined): Date { const parsed = value ? new Date(value) : fallbackTimestamp; return Number.isNaN(parsed.valueOf()) ? fallbackTimestamp : parsed; }
const toolTimestamps = tools.map((tool) => timestamp(tool.freshness.officialUrlCheckedOn || tool.freshness.curatedOn));
const issueTimestamps = issues.map((issue) => timestamp(issue.publishedOn));
const latestKnownTimestamp = [...toolTimestamps, ...issueTimestamps].reduce((latest, current) => current > latest ? current : latest, fallbackTimestamp);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/explore", "/compare", "/issues", "/about", "/policy", "/submit"];
  return [
    ...staticRoutes.map((path) => ({ url: `${base}${path}`, lastModified: latestKnownTimestamp, changeFrequency: "weekly" as const, priority: path === "" ? 1 : .7 })),
    ...tools.map((tool, index) => ({ url: `${base}/tools/${encodeURIComponent(tool.slug)}`, lastModified: toolTimestamps[index], changeFrequency: "monthly" as const, priority: .8 })),
    ...issues.map((issue, index) => ({ url: `${base}/issues/${encodeURIComponent(issue.id)}`, lastModified: issueTimestamps[index], changeFrequency: "monthly" as const, priority: .6 })),
  ];
}
