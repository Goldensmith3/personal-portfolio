function parseFlag(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "true" || normalized === "1" || normalized === "yes";
}

function parsePositiveInt(value: string | undefined): number | null {
  if (!value) return null;
  const parsed = Number.parseInt(value.trim(), 10);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return parsed;
}

export function isMaintenanceModeEnabled(): boolean {
  return parseFlag(process.env.MAINTENANCE_MODE);
}

export function isServiceUnavailableEnabled(): boolean {
  return parseFlag(process.env.SERVICE_UNAVAILABLE_MODE);
}

export interface MaintenanceConfig {
  message: string | null;
  estimatedEnd: string | null;
  retryAfterSeconds: number | null;
}

export function getMaintenanceConfig(): MaintenanceConfig {
  return {
    message: process.env.MAINTENANCE_MESSAGE?.trim() || null,
    estimatedEnd: process.env.MAINTENANCE_ESTIMATED_END?.trim() || null,
    retryAfterSeconds: parsePositiveInt(
      process.env.MAINTENANCE_RETRY_AFTER_SECONDS,
    ),
  };
}

export interface ServiceUnavailableConfig {
  retryAfterSeconds: number | null;
}

export function getServiceUnavailableConfig(): ServiceUnavailableConfig {
  return {
    retryAfterSeconds: parsePositiveInt(
      process.env.SERVICE_RETRY_AFTER_SECONDS,
    ),
  };
}
