export type CategoryId =
  | "accessibility"
  | "automation"
  | "capture"
  | "developer"
  | "files"
  | "media"
  | "network"
  | "privacy"
  | "productivity"
  | "storage"
  | "system";

export type LicenseKind = "open-source" | "freeware" | "commercial" | "freemium" | "source-available";
export type FreshnessState = "initial-curation" | "verified" | "needs-review";

export type CategoryAccent = "amber" | "blue" | "cyan" | "emerald" | "fuchsia" | "indigo" | "lime" | "orange" | "rose" | "teal" | "violet";

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
  accent: CategoryAccent;
}

export interface Freshness {
  curatedOn: string;
  officialUrlCheckedOn: string;
  state: FreshnessState;
  note: string;
}

export interface EditorialStatus {
  reviewer: string;
  sourceType: "official-publisher-route";
  reviewScope: "initial-metadata-only";
  nextReviewOn: string;
}

export interface SafetyProfile {
  level: "low" | "moderate" | "elevated";
  summary: string;
  disclosure: string;
}

export type Tool = UtilityTool;

export interface UtilityTool {
  slug: string;
  name: string;
  publisher: string;
  officialUrl: string;
  comparisonIds: string[];
  platform: string;
  pricing: string;
  license: string;
  licenseKind: LicenseKind;
  openSource: boolean;
  description: string;
  categories: CategoryId[];
  alternatives: string[];
  safety: SafetyProfile;
  freshness: Freshness;
  editorial: EditorialStatus;
}

export interface WeeklyIssue {
  id: string;
  number: number;
  publishedOn: string;
  title: string;
  summary: string;
  featuredToolSlugs: string[];
  archiveUrl?: string;
}

export interface CatalogValidationResult {
  valid: boolean;
  errors: string[];
}