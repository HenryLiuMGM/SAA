/**
 * One shared password in front of the whole site, for staging. It's off
 * unless STAGING_PASSWORD is set on the host, so never set it in production.
 * Deliberately basic: it keeps the public and search engines out, no more.
 */
export const STAGING_LOGIN_PATH = "/staging-login";
export const STAGING_LOGIN_SUBMIT_PATH = "/staging-login/submit";
export const STAGING_COOKIE = "saa_staging";

export function getStagingPassword(): string | undefined {
  return process.env.STAGING_PASSWORD?.trim() || undefined;
}

/** Cookie value: a hash, so the password itself isn't stored in the browser. */
export async function stagingToken(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(`saa-staging:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Only allow paths on this site, so the login can't forward people elsewhere. */
export function safeNextPath(value: unknown): string {
  if (typeof value !== "string" || !/^\/(?![/\\])[^\\\r\n\t]*$/.test(value)) return "/";
  return value.startsWith(STAGING_LOGIN_PATH) ? "/" : encodeURI(decodeSafely(value));
}

function decodeSafely(value: string): string {
  try {
    return decodeURI(value);
  } catch {
    return "/";
  }
}
