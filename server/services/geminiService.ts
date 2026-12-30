/**
 * Centralized Gemini AI Service
 *
 * Implements the official @google/genai SDK with:
 * - Lazy client initialization (fails gracefully if key missing)
 * - Required User-Agent: 'aistudio-build'
 * - Support for standard text, deep thinking mode, multimodal vision/docs, and structured JSON
 * - Strict response validation (no fake/mock fallback data)
 */

import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { GEMINI_MODELS, type GeminiModelId } from '../config/models.ts';
import { logger } from '../utils/logger.ts';

let aiClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || !apiKey.trim()) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey.trim(),
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  return aiClient;
}

export interface GenerateTextOptions {
  prompt: string;
  systemInstruction?: string;
  model?: GeminiModelId;
  temperature?: number;
  thinking?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'assistant';
  content: string;
}

export interface GenerateChatOptions {
  messages: ChatMessage[];
  systemInstruction?: string;
  model?: GeminiModelId;
  thinking?: boolean;
}

export interface MultimodalFile {
  mimeType: string;
  data: string; // base64 string
}

export interface MultimodalOptions {
  prompt: string;
  files: MultimodalFile[];
  systemInstruction?: string;
  model?: GeminiModelId;
}

export interface StructuredJsonOptions {
  prompt: string;
  systemInstruction?: string;
  model?: GeminiModelId;
}

export interface GenerateImageOptions {
  prompt: string;
  aspectRatio?: '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
  outputMimeType?: 'image/jpeg' | 'image/png';
}

// In-memory model circuit breaker to track quota exhaustion and temporary outages
const modelCooldowns = new Map<string, number>();

/**
 * Returns the active operational model, automatically routing away from
 * models currently cooling down due to quota or rate limits.
 */
export function getEffectiveModel(requestedModel: string): string {
  const cooldownUntil = modelCooldowns.get(requestedModel);
  if (cooldownUntil && Date.now() < cooldownUntil) {
    // If the requested model is cooling down, route to reliable flash lite
    if (requestedModel !== GEMINI_MODELS.FLASH_LITE) {
      return GEMINI_MODELS.FLASH_LITE;
    }
  }
  return requestedModel;
}

export function recordModelCooldown(model: string, durationMs = 15 * 60 * 1000): void {
  modelCooldowns.set(model, Date.now() + durationMs);
}

/**
 * Helper to call Gemini generateContent with automatic retry, exponential backoff,
 * and immediate intelligent failover upon 429 (Resource Exhausted) or 503 (High Demand).
 */
async function executeWithRetry(
  ai: GoogleGenAI,
  initialModel: string,
  contents: unknown,
  config?: Record<string, unknown>,
  maxRetries = 3
): Promise<{ text: string; modelUsed: string }> {
  let currentModel = getEffectiveModel(initialModel);

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // Cast safely: GoogleGenAI supports string, Array of Content, or { parts }
      const response = await ai.models.generateContent({
        model: currentModel,
        contents: contents as any,
        config: config && Object.keys(config).length > 0 ? config : undefined,
      });

      const outputText = response.text;
      if (!outputText || typeof outputText !== 'string' || !outputText.trim()) {
        throw new Error('Gemini returned an empty response.');
      }

      return {
        text: outputText.trim(),
        modelUsed: currentModel,
      };
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status;
      const message = String((err as Error)?.message || '');
      const is429 = status === 429 || message.includes('429') || message.includes('RESOURCE_EXHAUSTED') || message.includes('quota');
      const is503 = status === 503 || message.includes('503') || message.includes('high demand') || message.includes('UNAVAILABLE');
      const isTransient = is429 || is503 || message.includes('DEADLINE_EXCEEDED');

      if (is429) {
        // Model quota/rate limit exhausted: put into cooldown
        recordModelCooldown(currentModel, 15 * 60 * 1000);
      } else if (is503) {
        // High demand spike: short cooldown
        recordModelCooldown(currentModel, 2 * 60 * 1000);
      }

      // If an alternative model is available, switch immediately without failing the request
      if (isTransient && currentModel !== GEMINI_MODELS.FLASH_LITE) {
        logger.info(
          `Switching model from ${currentModel} to resilient ${GEMINI_MODELS.FLASH_LITE} (reason: status ${status || 'transient'})`
        );
        currentModel = GEMINI_MODELS.FLASH_LITE;
        // Proceed immediately to retry with the backup model
        continue;
      }

      if (attempt < maxRetries && is503) {
        const delayMs = Math.floor(500 * Math.pow(1.5, attempt - 1));
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }

      // If all attempts and fallbacks fail, log and throw
      logger.error(`Gemini request failed after ${attempt} attempt(s) on model ${currentModel}`, err);
      throw err;
    }
  }

  throw new Error('Gemini call failed after multiple attempts.');
}

/**
 * Standard Text Generation / Rewriting / Summarization
 */
export async function generateText(options: GenerateTextOptions): Promise<{
  text: string;
  modelUsed: string;
  thinkingEnabled: boolean;
}> {
  const ai = getGeminiClient();
  const isThinking = options.thinking ?? false;
  const model = isThinking ? GEMINI_MODELS.ADVANCED_PRO : (options.model || GEMINI_MODELS.DEFAULT_FLASH);

  const config: Record<string, unknown> = {};

  if (options.systemInstruction) {
    config.systemInstruction = options.systemInstruction;
  }

  if (isThinking) {
    // Per instructions: use gemini-3.1-pro-preview with ThinkingLevel.HIGH and do NOT set maxOutputTokens
    config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
  } else if (typeof options.temperature === 'number') {
    config.temperature = options.temperature;
  }

  logger.info(`Invoking Gemini text generation with model: ${model}, thinking: ${isThinking}`);

  const result = await executeWithRetry(
    ai,
    model,
    options.prompt,
    Object.keys(config).length > 0 ? config : undefined
  );

  return {
    text: result.text,
    modelUsed: result.modelUsed,
    thinkingEnabled: isThinking,
  };
}

/**
 * Multi-turn Chat Completion
 */
export async function generateChat(options: GenerateChatOptions): Promise<{
  reply: string;
  modelUsed: string;
}> {
  const ai = getGeminiClient();
  const isThinking = options.thinking ?? false;
  const model = isThinking ? GEMINI_MODELS.ADVANCED_PRO : (options.model || GEMINI_MODELS.DEFAULT_FLASH);

  // Format contents for multi-turn
  const contents = options.messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : m.role,
    parts: [{ text: m.content }],
  }));

  const config: Record<string, unknown> = {};
  if (options.systemInstruction) {
    config.systemInstruction = options.systemInstruction;
  }
  if (isThinking) {
    config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
  }

  logger.info(`Invoking Gemini chat with ${contents.length} turns, model: ${model}`);

  const result = await executeWithRetry(
    ai,
    model,
    contents,
    Object.keys(config).length > 0 ? config : undefined
  );

  return {
    reply: result.text,
    modelUsed: result.modelUsed,
  };
}

/**
 * Multimodal Analysis (Image & Document Understanding)
 */
export async function analyzeMultimodal(options: MultimodalOptions): Promise<{
  text: string;
  modelUsed: string;
}> {
  const ai = getGeminiClient();
  const model = options.model || GEMINI_MODELS.DEFAULT_FLASH;

  const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

  // Add files
  for (const file of options.files) {
    // Strip data URL header if present (e.g. "data:image/png;base64,")
    const cleanBase64 = file.data.includes(';base64,')
      ? file.data.split(';base64,')[1]
      : file.data;

    parts.push({
      inlineData: {
        mimeType: file.mimeType,
        data: cleanBase64,
      },
    });
  }

  // Add text prompt
  parts.push({ text: options.prompt });

  const config: Record<string, unknown> = {};
  if (options.systemInstruction) {
    config.systemInstruction = options.systemInstruction;
  }

  logger.info(`Invoking Gemini multimodal with ${options.files.length} file(s), model: ${model}`);

  const result = await executeWithRetry(
    ai,
    model,
    { parts },
    Object.keys(config).length > 0 ? config : undefined
  );

  return {
    text: result.text,
    modelUsed: result.modelUsed,
  };
}

/**
 * Structured JSON Extraction & Generation
 */
export async function generateStructuredJson<T = unknown>(options: StructuredJsonOptions): Promise<{
  data: T;
  raw: string;
  modelUsed: string;
}> {
  const ai = getGeminiClient();
  const model = options.model || GEMINI_MODELS.DEFAULT_FLASH;

  const config: Record<string, unknown> = {
    responseMimeType: 'application/json',
  };

  if (options.systemInstruction) {
    config.systemInstruction = options.systemInstruction;
  }

  logger.info(`Invoking Gemini structured JSON generation with model: ${model}`);

  const result = await executeWithRetry(
    ai,
    model,
    options.prompt,
    config
  );

  try {
    const parsed = JSON.parse(result.text) as T;
    return {
      data: parsed,
      raw: result.text,
      modelUsed: result.modelUsed,
    };
  } catch (parseError) {
    logger.error('Failed to parse Gemini JSON output', parseError);
    throw new Error('The AI generated an invalid JSON response structure.');
  }
}

/**
 * Image Generation (using gemini-3.1-flash-lite-image)
 */
export async function generateImage(options: GenerateImageOptions): Promise<{
  base64Image: string;
  mimeType: string;
}> {
  const ai = getGeminiClient();
  const model = 'gemini-3.1-flash-lite-image';

  logger.info(`Invoking Gemini image generation with model: ${model}`);
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          { text: options.prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: options.aspectRatio || "1:1"
        }
      }
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error('Gemini did not return any candidates.');
    }

    let base64EncodeString: string | null = null;
    let outMimeType: string = options.outputMimeType || 'image/jpeg';

    for (const part of response.candidates[0].content.parts || []) {
      if (part.inlineData) {
        base64EncodeString = part.inlineData.data;
        if (part.inlineData.mimeType) {
          outMimeType = part.inlineData.mimeType;
        }
        break;
      }
    }

    if (!base64EncodeString) {
      throw new Error('Gemini image payload is missing inlineData bytes.');
    }

    return {
      base64Image: base64EncodeString,
      mimeType: outMimeType,
    };
  } catch (err) {
    logger.error('Gemini image generation failed', err);
    throw err;
  }
}

