import { Router } from 'express';
import { requireAdmin } from '../middleware/authMiddleware.ts';
import jwt from 'jsonwebtoken';
import { adminService } from '../services/adminService.ts';

export const adminRouter = Router();

// Login endpoint
adminRouter.post('/login', (req, res) => {
  const { password } = req.body;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SECRET || global.ADMIN_SECRET_FALLBACK;

  if (!adminPassword) {
    console.error('Server configuration error: ADMIN_PASSWORD is not set.');
    return res.status(500).json({ error: 'Server authentication is not properly configured.' });
  }
  
  if (password === adminPassword) {
    const token = jwt.sign({ role: 'admin' }, secret, { expiresIn: '8h' });
    
    // Set HTTP-only cookie
    res.cookie('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 8 * 60 * 60 * 1000 // 8 hours
    });
    
    return res.json({ success: true, token });
  } else {
    return res.status(401).json({ error: 'Invalid password' });
  }
});

adminRouter.post('/logout', (req, res) => {
  res.clearCookie('admin_token');
  res.json({ success: true });
});

// Protect all routes below
adminRouter.use(requireAdmin);

adminRouter.get('/status', (req, res) => {
  res.json({ success: true, user: (req as any).admin });
});

adminRouter.get('/config', (req, res) => {
  res.json({
    geminiConfigured: !!process.env.GEMINI_API_KEY,
    authActive: true,
    serverHealthy: true,
    toolMetadataOverrides: adminService.getOverrides()
  });
});

adminRouter.post('/tools/override', (req, res) => {
  const { toolId, changes } = req.body;
  if (!toolId || !changes) {
    return res.status(400).json({ error: 'Missing toolId or changes' });
  }
  adminService.updateOverride(toolId, changes);
  res.json({ success: true, overrides: adminService.getOverrides() });
});
