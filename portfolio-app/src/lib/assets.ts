import { existsSync } from "node:fs";
import path from "node:path";
import { siteProfile } from "@/data/site";

/**
 * Checks whether a static file exists inside `public/` so components can
 * safely activate real assets when supplied without causing 404 errors.
 */
export function hasPublicAsset(relativePath: string): boolean {
  const normalized = relativePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", normalized);
  return existsSync(fullPath);
}

/**
 * Centralized resume availability check controlled by `siteProfile.resumeAvailable`
 * and verified against the presence of `public/resume.pdf`.
 */
export function isResumeDownloadEnabled(): boolean {
  return siteProfile.resumeAvailable && hasPublicAsset(siteProfile.resumeHref);
}
