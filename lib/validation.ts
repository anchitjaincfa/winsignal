import { categories, issues, tools } from "./catalog";
import { isAllowedComparisonId, isSafeOfficialUrl } from "./safety";
import type { CatalogValidationResult, UtilityTool, WeeklyIssue } from "./types";

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Lightweight runtime validation for curated content. It checks content shape
 * and safe link/identifier invariants; it does not verify publishers, binaries,
 * licenses, releases, or the absence of malware.
 */
export function validateCatalog(
  candidateTools: readonly UtilityTool[] = tools,
  candidateIssues: readonly WeeklyIssue[] = issues,
): CatalogValidationResult {
  const errors: string[] = [];
  const knownCategories = new Set(categories.map((category) => category.id));
  const knownSlugs = new Set<string>();
  const knownComparisonIds = new Set<string>();
  const knownIssueIds = new Set<string>();
  const knownIssueNumbers = new Set<number>();

  for (const tool of candidateTools) {
    const prefix = `tool:${tool.slug || "<missing-slug>"}`;
    if (!tool.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tool.slug)) errors.push(`${prefix} has an invalid slug`);
    if (knownSlugs.has(tool.slug)) errors.push(`${prefix} duplicates a slug`);
    knownSlugs.add(tool.slug);

    for (const field of [tool.name, tool.publisher, tool.platform, tool.pricing, tool.license, tool.description]) {
      if (!field.trim()) errors.push(`${prefix} has an empty required text field`);
    }
    if (!isSafeOfficialUrl(tool.officialUrl)) errors.push(`${prefix} has an unapproved official URL`);
    if (!tool.comparisonIds.length) errors.push(`${prefix} needs at least one comparison ID`);
    for (const id of tool.comparisonIds) {
      if (!isAllowedComparisonId(id)) errors.push(prefix + " has an unapproved comparison ID: " + id);
      if (knownComparisonIds.has(id)) errors.push(prefix + " duplicates comparison ID: " + id);
      knownComparisonIds.add(id);
    }
    if (!tool.categories.length || tool.categories.some((category) => !knownCategories.has(category))) {
      errors.push(`${prefix} has an unknown or empty category list`);
    }
    if (!tool.alternatives.length || tool.alternatives.some((alternative) => !alternative.trim())) {
      errors.push(`${prefix} needs named alternatives`);
    }
    if (!tool.safety.summary.trim() || !tool.safety.disclosure.trim()) {
      errors.push(`${prefix} has incomplete safety disclosure`);
    }
    if (!isoDatePattern.test(tool.freshness.curatedOn) || !isoDatePattern.test(tool.freshness.officialUrlCheckedOn) || !tool.freshness.note.trim()) {
      errors.push(`${prefix} has incomplete freshness information`);
    }
    if (
      !tool.editorial.reviewer.trim() ||
      tool.editorial.sourceType !== "official-publisher-route" ||
      tool.editorial.reviewScope !== "initial-metadata-only" ||
      !isoDatePattern.test(tool.editorial.nextReviewOn)
    ) {
      errors.push(`${prefix} has incomplete editorial status`);
    }
  }

  for (const issue of candidateIssues) {
    const prefix = `issue:${issue.id || "<missing-id>"}`;
    if (!issue.id || knownIssueIds.has(issue.id)) errors.push(`${prefix} has a missing or duplicate ID`);
    knownIssueIds.add(issue.id);
    if (!Number.isInteger(issue.number) || issue.number < 1 || knownIssueNumbers.has(issue.number)) {
      errors.push(`${prefix} has an invalid or duplicate issue number`);
    }
    knownIssueNumbers.add(issue.number);
    if (!isoDatePattern.test(issue.publishedOn) || !issue.title.trim() || !issue.summary.trim()) {
      errors.push(`${prefix} has incomplete publication information`);
    }
    if (!issue.featuredToolSlugs.length) errors.push(`${prefix} has no featured tools`);
    for (const slug of issue.featuredToolSlugs) {
      if (!knownSlugs.has(slug)) errors.push(`${prefix} references unknown tool: ${slug}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export const catalogValidation = validateCatalog();