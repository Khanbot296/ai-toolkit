import { Router } from 'express';
import { MODEL_CAPABILITIES } from '../config/models.ts';

export const healthRouter = Router();

healthRouter.get('/health', (_req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const isKeyConfigured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.trim().length > 10);

  res.json({
    status: 'ok',
    phase: 1,
    service: 'AI Tools Platform Backend',
    timestamp: new Date().toISOString(),
    gemini: {
      configured: isKeyConfigured,
      sdk: '@google/genai',
      supportedModels: Object.keys(MODEL_CAPABILITIES),
    },
    capabilities: {
      textGeneration: true,
      highThinkingMode: true,
      multimodalVision: true,
      multimodalDocuments: true,
      structuredJson: true,
      chat: true,
      localUtilities: true,
    },
  });
});
