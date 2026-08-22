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
export type FreshnessState = "reviewed" | "needs-review";

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
  accent: string;
}

export interface Freshness {
  curatedOn: string;
  state: FreshnessState;
  note: string;
}

export interface SafetyProfile {
  level: "low" | "moderate" | "elevated";
  summary: string;
  disclosure: string;
}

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
