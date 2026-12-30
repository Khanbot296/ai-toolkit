import type { Request, Response, NextFunction } from 'express';

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

const windowMs = 60 * 1000; // 1 minute window
const maxRequestsPerWindow = 60; // Max 60 requests per minute per client
const clients = new Map<string, RateLimitRecord>();

export function rateLimiter(req: Request, res: Response, next: NextFunction): void {
  // Skip rate limiting for static assets or health checks
  if (req.path === '/api/health' || !req.path.startsWith('/api/')) {
    next();
    return;
  }

  const clientIp = (req.headers['cf-connecting-ip'] as string) || (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown-client';
  const now = Date.now();
  // Opportunistically remove expired entries; avoid a background timer in Workers.
  for (const [ip, entry] of clients.entries()) {
    if (now > entry.resetTime) clients.delete(ip);
  }\n  const record = clients.get(clientIp);

  if (!record || now > record.resetTime) {
    clients.set(clientIp, {
      count: 1,
      resetTime: now + windowMs,
    });
    next();
    return;
  }

  if (record.count >= maxRequestsPerWindow) {
    const retryAfter = Math.ceil((record.resetTime - now) / 1000);
    res.setHeader('Retry-After', retryAfter.toString());
    res.status(429).json({
      error: 'Too Many Requests',
      message: `Rate limit exceeded. Please wait ${retryAfter} seconds before submitting another request.`,
    });
    return;
  }

  record.count += 1;
  next();
}
