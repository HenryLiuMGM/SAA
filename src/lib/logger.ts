type LogExtra = Record<string, unknown>;

function serializeError(error: unknown) {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  return { message: String(error) };
}

function getTimestamp() {
  // Avoid `new Date()` during Next.js static prerender.
  if (typeof window === "undefined") {
    return "server";
  }

  return new Date().toISOString();
}

/**
 * Central error logger for the SAA-UT app.
 * Extend this later to ship logs to a monitoring service.
 */
export function logError(
  context: string,
  error: unknown,
  extra: LogExtra = {},
) {
  const payload = {
    context,
    error: serializeError(error),
    ...extra,
    timestamp: getTimestamp(),
    timezone: "Asia/Singapore",
  };

  console.error("[SAA-UT]", payload);
  return payload;
}

export function logInfo(context: string, extra: LogExtra = {}) {
  console.info("[SAA-UT]", {
    context,
    ...extra,
    timestamp: getTimestamp(),
    timezone: "Asia/Singapore",
  });
}
