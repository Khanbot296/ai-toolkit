import { httpServerHandler } from 'cloudflare:node';
import { app } from '../server/app.ts';

// Cloudflare Workers supports Node.js HTTP servers with the configured
// compatibility date and nodejs_compat runtime.
const server = app.listen(3000);
const apiHandler = httpServerHandler(server);

const SOCIAL_CRAWLER_PATHS = new Set([
  '/online-earning-in-pakistan',
  '/article/online-earning-in-pakistan',
  '/article',
  '/chatgpt-gemini-free-credits',
  '/article/chatgpt-gemini-free-credits',
]);

const SOCIAL_CRAWLER_PATTERN =
  /facebookexternalhit|Facebot|Twitterbot|LinkedInBot|WhatsApp|TelegramBot|Slackbot|Discordbot/i;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const userAgent = request.headers.get('user-agent') || '';
    const shouldUseExpress =
      url.pathname === '/api' ||
      url.pathname.startsWith('/api/') ||
      (SOCIAL_CRAWLER_PATHS.has(url.pathname) &&
        SOCIAL_CRAWLER_PATTERN.test(userAgent));

    if (shouldUseExpress) {
      return apiHandler.fetch(request, env, ctx);
    }

    // Static files and SPA routes are served by the Workers Assets binding.
    return env.ASSETS.fetch(request);
  },
};
