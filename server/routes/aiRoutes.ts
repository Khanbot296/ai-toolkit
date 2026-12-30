import { Router } from 'express';
import {
  generateText,
  generateChat,
  analyzeMultimodal,
  generateStructuredJson,
  generateImage,
} from '../services/geminiService.ts';
import {
  validateTextRequest,
  validateChatRequest,
  validateMultimodalRequest,
} from '../middleware/validator.ts';
import { MODEL_CAPABILITIES, GEMINI_MODELS } from '../config/models.ts';

export const aiRouter = Router();

/**
 * GET /api/ai/models - List supported centralized models
 */
aiRouter.get('/models', (_req, res) => {
  res.json({
    defaultModel: GEMINI_MODELS.DEFAULT_FLASH,
    thinkingModel: GEMINI_MODELS.ADVANCED_PRO,
    models: Object.values(MODEL_CAPABILITIES),
  });
});

/**
 * POST /api/ai/generate - General text generation, rewriting, summarization, translation
 */
aiRouter.post('/generate', validateTextRequest, async (req, res, next) => {
  try {
    const { prompt, systemInstruction, model, temperature, thinking } = req.body;

    const result = await generateText({
      prompt,
      systemInstruction,
      model,
      temperature: typeof temperature === 'number' ? temperature : undefined,
      thinking: Boolean(thinking),
    });

    res.json({
      success: true,
      text: result.text,
      modelUsed: result.modelUsed,
      thinkingEnabled: result.thinkingEnabled,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/ai/chat - Multi-turn conversation
 */
aiRouter.post('/chat', validateChatRequest, async (req, res, next) => {
  try {
    const { messages, systemInstruction, model, thinking } = req.body;

    const result = await generateChat({
      messages,
      systemInstruction,
      model,
      thinking: Boolean(thinking),
    });

    res.json({
      success: true,
      reply: result.reply,
      modelUsed: result.modelUsed,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/ai/multimodal - Image & document understanding
 */
aiRouter.post('/multimodal', validateMultimodalRequest, async (req, res, next) => {
  try {
    const { prompt, files, systemInstruction, model } = req.body;

    const result = await analyzeMultimodal({
      prompt,
      files,
      systemInstruction,
      model,
    });

    res.json({
      success: true,
      text: result.text,
      modelUsed: result.modelUsed,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/ai/structured - Strict JSON generation / classification
 */
aiRouter.post('/structured', validateTextRequest, async (req, res, next) => {
  try {
    const { prompt, systemInstruction, model } = req.body;

    const result = await generateStructuredJson({
      prompt,
      systemInstruction,
      model,
    });

    res.json({
      success: true,
      data: result.data,
      raw: result.raw,
      modelUsed: result.modelUsed,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/ai/image - Generate images using Imagen 3
 */
aiRouter.post('/image', async (req, res, next) => {
  try {
    const { prompt, aspectRatio, outputMimeType } = req.body;
    
    if (typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'Prompt is required and cannot be empty.',
      });
      return;
    }

    const result = await generateImage({
      prompt,
      aspectRatio,
      outputMimeType,
    });
    
    res.json({
      success: true,
      base64Image: result.base64Image,
      mimeType: result.mimeType,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

