/**
 * Centralized Gemini Model Configuration
 *
 * Single source of truth for all Gemini models, capabilities, and settings.
 * Compliant with @google/genai SDK guidelines:
 * - gemini-3.8-flash for general text, summaries, fast generation, multimodal
 * - gemini-3.1-pro-preview for deep reasoning/high thinking mode & complex coding
 */

export const GEMINI_MODELS = {
  // Primary reliable model for general text, summaries, conversation, and multimodal tasks
  DEFAULT_FLASH: 'gemini-3.1-flash-lite',
  FLASH_PREVIEW: 'gemini-3.8-flash',
  // Advanced model for complex reasoning, STEM, coding, and thinking mode
  ADVANCED_PRO: 'gemini-3.1-pro-preview',
  // High-efficiency lite model
  FLASH_LITE: 'gemini-3.1-flash-lite',
} as const;

export type GeminiModelId = typeof GEMINI_MODELS[keyof typeof GEMINI_MODELS];

export interface ModelCapability {
  id: GeminiModelId;
  displayName: string;
  description: string;
  recommendedFor: string[];
  supportsThinking: boolean;
  supportsMultimodal: boolean;
  supportsStructuredJson: boolean;
}

export const MODEL_CAPABILITIES: Record<GeminiModelId, ModelCapability> = {
  [GEMINI_MODELS.DEFAULT_FLASH]: {
    id: GEMINI_MODELS.DEFAULT_FLASH,
    displayName: 'Gemini 3.1 Flash Lite',
    description: 'Ultra-fast, highly reliable multimodal model for general text, writing, summaries, and vision.',
    recommendedFor: ['Text Generation', 'Summarization', 'Translation', 'Brainstorming', 'Content Rewriting', 'Image Analysis'],
    supportsThinking: false,
    supportsMultimodal: true,
    supportsStructuredJson: true,
  },
  [GEMINI_MODELS.FLASH_PREVIEW]: {
    id: GEMINI_MODELS.FLASH_PREVIEW,
    displayName: 'Gemini 3.8 Flash (Preview)',
    description: 'High-capability preview flash model with advanced multimodal capabilities.',
    recommendedFor: ['Advanced Text Generation', 'Complex Summarization', 'Multimodal Understanding'],
    supportsThinking: false,
    supportsMultimodal: true,
    supportsStructuredJson: true,
  },
  [GEMINI_MODELS.ADVANCED_PRO]: {
    id: GEMINI_MODELS.ADVANCED_PRO,
    displayName: 'Gemini 3.1 Pro (High Thinking)',
    description: 'Advanced reasoning model with deep thinking mode enabled for complex logic, math, and code architecture.',
    recommendedFor: ['Deep Reasoning', 'Algorithm Design', 'Code Debugging', 'Complex Logic', 'System Architecture'],
    supportsThinking: true,
    supportsMultimodal: true,
    supportsStructuredJson: true,
  },
};

/**
 * Returns the recommended model for a given task archetype
 */
export function getModelForTask(task: 'general' | 'thinking' | 'coding' | 'multimodal' | 'quick'): GeminiModelId {
  switch (task) {
    case 'thinking':
    case 'coding':
      return GEMINI_MODELS.ADVANCED_PRO;
    case 'quick':
      return GEMINI_MODELS.FLASH_LITE;
    case 'general':
    case 'multimodal':
    default:
      return GEMINI_MODELS.DEFAULT_FLASH;
  }
}
