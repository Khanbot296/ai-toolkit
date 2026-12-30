import type { ToolDefinition } from '../types/tools.ts';
import { chatAndAssistantTools } from './categories/chatAndAssistant.ts';
import { writingAndContentTools } from './categories/writingAndContent.ts';
import { seoAndMarketingTools } from './categories/seoAndMarketing.ts';
import { codingTools } from './categories/coding.ts';
import { educationTools } from './categories/education.ts';
import { socialMediaTools } from './categories/socialMedia.ts';
import { businessTools } from './categories/business.ts';
import { resumeCareerTools } from './categories/resumeCareer.ts';
import { productivityTools } from './categories/productivity.ts';
import { languageTools } from './categories/language.ts';
import { localUtilityTools } from './categories/localUtilities.ts';
import { specializedMediaTools } from './categories/specializedMedia.ts';

export const TOOLS_REGISTRY: ToolDefinition[] = [
  ...chatAndAssistantTools,
  ...writingAndContentTools,
  ...seoAndMarketingTools,
  ...codingTools,
  ...educationTools,
  ...socialMediaTools,
  ...businessTools,
  ...resumeCareerTools,
  ...productivityTools,
  ...languageTools,
  ...localUtilityTools,
  ...specializedMediaTools,
];

export const TOOL_CATEGORIES = [
  'AI Chat & Assistant',
  'Writing & Content',
  'SEO & Marketing',
  'Coding',
  'Education & Study',
  'Document & PDF',
  'Social Media',
  'Business',
  'Resume & Career',
  'Productivity',
  'Translation & Language',
  'Local / Browser Utilities',
  'Image Tools',
  'Video Tools',
  'Audio Tools',
] as const;

/**
 * Filter function to verify a tool is active, usable, and supported
 * with existing Gemini, internal API, or local browser processing.
 * Tools requiring unconfigured external third-party APIs (e.g., ElevenLabs, Runway, etc.)
 * are completely excluded from public discovery, navigation, searches, and direct access.
 */
export function isToolAvailable(tool: ToolDefinition): boolean {
  if (tool.status === 'E' || tool.status === 'C' || tool.status === 'D') {
    return false;
  }
  if (tool.apiRequired === 'external') {
    return false;
  }
  return tool.status === 'A' || tool.status === 'F';
}

/**
 * Single source of truth for all public-facing tools across AI HUB.
 * Contains only active, genuinely functional tools.
 */
export const PUBLIC_TOOLS_REGISTRY: ToolDefinition[] = TOOLS_REGISTRY.filter(isToolAvailable);

/**
 * Public categories that have at least one active, working tool.
 * Categories with 0 active tools are excluded so users never encounter empty or broken sections.
 */
export const PUBLIC_TOOL_CATEGORIES = TOOL_CATEGORIES.filter(cat =>
  PUBLIC_TOOLS_REGISTRY.some(t => t.category === cat)
);
 