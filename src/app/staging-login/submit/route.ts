import {
  getStagingPassword,
  safeNextPath,
  STAGING_COOKIE,
  STAGING_LOGIN_PATH,
  stagingToken,
} from "@/lib/staging-login";

const THIRTY_DAYS = 60 * 60 * 24 * 30;

/** Checks the shared staging password, then sends the visitor to the page they wanted. */
export async function POST(request: Request) {
  const password = getStagingPassword();
  const form = await request.formData();
  const next = safeNextPath(form.get("next"));
  const entered = form.get("password");

  // Relative Location headers keep working behind the staging server's nginx.
  if (password && (typeof entered !== "string" || entered.trim() !== password)) {
    const query = new URLSearchParams({ error: "1", next });
    return new Response(null, {
      status: 303,
      headers: { Location: `${STAGING_LOGIN_PATH}?${query}` },
    });
  }

  const headers = new Headers({ Location: next });
  if (password) {
    headers.set(
      "Set-Cookie",
      `${STAGING_COOKIE}=${await stagingToken(password)}; Path=/; Max-Age=${THIRTY_DAYS}; HttpOnly; SameSite=Lax`,
    );
  }
  return new Response(null, { status: 303, headers });
}
