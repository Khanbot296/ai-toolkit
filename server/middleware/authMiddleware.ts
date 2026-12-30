import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  // Check cookie or auth header
  let token = req.cookies?.admin_token;
  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }
  }

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  try {
    const secret = process.env.ADMIN_SECRET || global.ADMIN_SECRET_FALLBACK;
    if (!secret) {
      return res.status(500).json({ error: 'Server authentication is not properly configured.' });
    }
    const decoded = jwt.verify(token, secret);
    (req as any).admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
}
