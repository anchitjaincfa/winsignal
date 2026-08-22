import { issues, tools, type Issue, type Tool } from "@/lib/catalog";

export type ToolView = {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  trustScore: number;
  pricing: string;
  license: string;
  platforms: string[];
  updated: string;
  website?: string;
  install?: string;
  features: string[];
  cautions: string[];
  openSource: boolean;
};

export type IssueView = {
  id: string;
  title: string;
  summary: string;
  severity: "low" | "medium" | "high" | "critical";
  status: string;
  toolName: string;
  toolSlug?: string;
  updated: string;
};

type LooseRecord = Record<string, unknown>;

function record(value: unknown): LooseRecord {
  return value && typeof value === "object" ? (value as LooseRecord) : {};
}

function firstText(...values: unknown[]): string {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return "";
}

function textList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => firstText(item, record(item).name, record(item).title)).filter(Boolean);
  }
  return typeof value === "string" ? value.split(/[,|]/).map((item) => item.trim()).filter(Boolean) : [];
}

function categoryName(value: unknown): string {
  return firstText(value, record(value).name, record(value).label, record(value).title) || "Utility";
}

function score(value: unknown): number {
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) return 72;
  return Math.max(0, Math.min(100, Math.round(numeric <= 1 ? numeric * 100 : numeric)));
}

function dateText(value: unknown): string {
  if (!value) return "Recently reviewed";
  const date = new Date(String(value));
  return Number.isNaN(date.valueOf())
    ? String(value)
    : new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

export function asToolView(tool: Tool): ToolView {
  const item = record(tool);
  const name = firstText(item.name, item.title) || "Unnamed utility";
  const slug = firstText(item.slug, item.id, name.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  const source = firstText(item.source, item.license, item.licenseType).toLowerCase();
  const openSource = item.openSource === true || item.isOpenSource === true || source.includes("open") || source.includes("mit") || source.includes("gpl");
  return {
    id: firstText(item.id, slug),
    slug,
    name,
    category: categoryName(item.category),
    tagline: firstText(item.tagline, item.summary, item.shortDescription, item.description) || "A practical Windows utility.",
    description: firstText(item.description, item.longDescription, item.summary, item.tagline) || "WinSignal is still collecting the full product profile for this utility.",
    trustScore: score(item.trustScore ?? item.score ?? item.signalScore),
    pricing: firstText(item.pricing, item.price, item.pricingModel) || "See publisher",
    license: firstText(item.license, item.licenseType, item.source) || "Not disclosed",
    platforms: textList(item.platforms ?? item.platform ?? "Windows") || ["Windows"],
    updated: dateText(item.lastVerified ?? item.updatedAt ?? item.lastUpdated ?? item.reviewedAt),
    website: firstText(item.website, item.url, item.homepage, item.downloadUrl) || undefined,
    install: firstText(item.install, item.installCommand, item.winget, item.choco) || undefined,
    features: textList(item.features ?? item.highlights ?? item.pros).slice(0, 6),
    cautions: textList(item.cautions ?? item.cons ?? item.notes).slice(0, 4),
    openSource,
  };
}

export function asIssueView(issue: Issue): IssueView {
  const item = record(issue);
  const tool = record(item.tool);
  const rawSeverity = firstText(item.severity, item.level).toLowerCase();
  const severity = rawSeverity === "critical" || rawSeverity === "high" || rawSeverity === "low" ? rawSeverity : "medium";
  return {
    id: firstText(item.id, item.slug, item.title) || "issue",
    title: firstText(item.title, item.name) || "Unlabeled issue",
    summary: firstText(item.summary, item.description, item.detail) || "More detail will be added as the report is reviewed.",
    severity,
    status: firstText(item.status, item.state) || "Investigating",
    toolName: firstText(item.toolName, tool.name, item.product) || "Unassigned tool",
    toolSlug: firstText(item.toolSlug, tool.slug) || undefined,
    updated: dateText(item.updatedAt ?? item.lastUpdated ?? item.createdAt),
  };
}

export const catalogTools = (tools as readonly Tool[]).map(asToolView);
export const catalogIssues = (issues as readonly Issue[]).map(asIssueView);

export function safeExternalUrl(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}
