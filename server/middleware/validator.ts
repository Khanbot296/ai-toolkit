import type { Request, Response, NextFunction } from 'express';

const MAX_PROMPT_LENGTH = 50000; // 50,000 characters max
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB limit for base64 file payloads
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
  'text/plain',
  'text/markdown',
  'text/csv',
  'application/json',
]);

export function validateTextRequest(req: Request, res: Response, next: NextFunction): void {
  const { prompt } = req.body;

  if (typeof prompt !== 'string' || !prompt.trim()) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Prompt is required and cannot be empty.',
    });
    return;
  }

  if (prompt.length > MAX_PROMPT_LENGTH) {
    res.status(400).json({
      error: 'Validation Error',
      message: `Prompt exceeds maximum character limit of ${MAX_PROMPT_LENGTH.toLocaleString()} characters.`,
    });
    return;
  }

  next();
}

export function validateChatRequest(req: Request, res: Response, next: NextFunction): void {
  const { messages } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Messages array is required and must contain at least one message.',
    });
    return;
  }

  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    if (!msg || typeof msg.content !== 'string' || !msg.content.trim()) {
      res.status(400).json({
        error: 'Validation Error',
        message: `Message at index ${i} is missing valid content string.`,
      });
      return;
    }
    if (msg.role !== 'user' && msg.role !== 'model' && msg.role !== 'assistant') {
      res.status(400).json({
        error: 'Validation Error',
        message: `Message at index ${i} has invalid role "${msg.role}". Allowed roles: user, model, assistant.`,
      });
      return;
    }
  }

  next();
}

export function validateMultimodalRequest(req: Request, res: Response, next: NextFunction): void {
  const { prompt, files } = req.body;

  if (typeof prompt !== 'string' || !prompt.trim()) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Prompt is required for multimodal analysis.',
    });
    return;
  }

  if (!Array.isArray(files) || files.length === 0) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'At least one file (image or document) is required.',
    });
    return;
  }

  if (files.length > 5) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Maximum 5 files can be analyzed in a single request.',
    });
    return;
  }

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    if (!file || typeof file.data !== 'string' || typeof file.mimeType !== 'string') {
      res.status(400).json({
        error: 'Validation Error',
        message: `File at index ${i} must include base64 "data" string and "mimeType".`,
      });
      return;
    }

    if (!ALLOWED_MIME_TYPES.has(file.mimeType)) {
      res.status(400).json({
        error: 'Validation Error',
        message: `Unsupported file type: "${file.mimeType}". Supported types: JPEG, PNG, WEBP, GIF, PDF, CSV, JSON, Plain Text.`,
      });
      return;
    }

    // Estimate base64 byte size
    const byteLength = (file.data.length * 3) / 4;
    if (byteLength > MAX_FILE_SIZE_BYTES) {
      res.status(400).json({
        error: 'Validation Error',
        message: `File at index ${i} exceeds maximum allowed size of 10MB.`,
      });
      return;
    }
  }

  next();
}
