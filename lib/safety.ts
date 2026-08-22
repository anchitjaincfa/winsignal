import { tools } from "./catalog";
import type { UtilityTool } from "./types";

/**
 * The UI only treats these hosts as approved external destinations. This is an
 * outbound-link guard, not a security assessment of content hosted there.
 */
export const allowedOriginHosts = new Set<string>([
  "www.7-zip.org",
  "www.autohotkey.com",
  "www.bcuninstaller.com",
  "www.flowlauncher.com",
  "www.libreoffice.org",
  "www.qbittorrent.org",
  "www.sumatrapdfreader.org",
  "www.ventoy.net",
  "www.videolan.org",
  "www.voidtools.com",
  "diskanalyzer.com",
  "filezilla-project.org",
  "getgreenshot.org",
  "github.com",
  "keepass.info",
  "localsend.org",
  "obsproject.com",
  "pcmanager.microsoft.com",
  "peazip.github.io",
  "rufus.ie",
  "syncthing.net",
  "windhawk.net",
  "windirstat.net",
  "winscp.net",
  "learn.microsoft.com",
]);

const comparisonIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** IDs are catalog labels, never package-manager names or executable commands. */
export const allowedComparisonIds = new Set<string>(
  tools.flatMap((tool) => tool.comparisonIds),
);

export function isAllowedOrigin(value: string | URL): boolean {
  try {
    const url = typeof value === "string" ? new URL(value) : value;
    return (
      url.protocol === "https:" &&
      url.username.length === 0 &&
      url.password.length === 0 &&
      url.port.length === 0 &&
      allowedOriginHosts.has(url.hostname.toLowerCase())
    );
  } catch {
    return false;
  }
}

export function isSafeOfficialUrl(value: string): boolean {
  return isAllowedOrigin(value);
}

export function getSafeOfficialUrl(tool: Pick<UtilityTool, "officialUrl">): string | null {
  return isSafeOfficialUrl(tool.officialUrl) ? tool.officialUrl : null;
}

export function isAllowedComparisonId(value: unknown): value is string {
  return typeof value === "string" && comparisonIdPattern.test(value) && allowedComparisonIds.has(value);
}

export function sanitizeCompareIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter(isAllowedComparisonId))];
}
