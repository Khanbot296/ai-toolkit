/**
 * Safe Server Logger
 * Redacts potential secrets, keys, and tokens from all log entries.
 */

function sanitize(message: unknown): unknown {
  if (typeof message === 'string') {
    return message
      .replace(/AIza[0-9A-Za-z-_]{35}/g, '[REDACTED_API_KEY]')
      .replace(/(?:key|token|secret|password)=([^\s&]+)/gi, '$1=[REDACTED]');
  }
  if (typeof message === 'object' && message !== null) {
    const copy = Array.isArray(message) ? [...message] : { ...message };
    for (const key of Object.keys(copy)) {
      if (/key|token|secret|password|authorization/i.test(key)) {
        (copy as Record<string, unknown>)[key] = '[REDACTED]';
      } else {
        (copy as Record<string, unknown>)[key] = sanitize((copy as Record<string, unknown>)[key]);
      }
    }
    return copy;
  }
  return message;
}

export const logger = {
  info: (msg: string, ...args: unknown[]) => {
    console.log(`[INFO] [${new Date().toISOString()}] ${msg}`, ...args.map(sanitize));
  },
  warn: (msg: string, ...args: unknown[]) => {
    console.warn(`[WARN] [${new Date().toISOString()}] ${msg}`, ...args.map(sanitize));
  },
  error: (msg: string, err?: unknown) => {
    const errMessage = err instanceof Error ? err.message : String(err || '');
    console.error(`[ERROR] [${new Date().toISOString()}] ${msg} - ${sanitize(errMessage)}`);
  },
};
