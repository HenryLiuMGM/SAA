/**
 * Maintenance mode: while it's on, every page shows /maintenance instead
 * (see src/proxy.ts). It's on by default so the site stays hidden until
 * launch. To show the real site, set MAINTENANCE_MODE=off on the host
 * (e.g. Vercel → Settings → Environment Variables) and redeploy, or remove
 * this check. Under `next dev` it's off unless MAINTENANCE_MODE=on.
 */
export function isMaintenanceMode(): boolean {
  const setting = process.env.MAINTENANCE_MODE?.trim().toLowerCase();
  if (process.env.NODE_ENV === "development") return setting === "on";
  return setting !== "off";
}

export const MAINTENANCE_PATH = "/maintenance";
