import express from 'express';
import { aiRouter } from './routes/aiRoutes.ts';
import { healthRouter } from './routes/healthRoutes.ts';
import { adminRouter } from './routes/adminRoutes.ts';
import { rateLimiter } from './middleware/rateLimiter.ts';
import { errorHandler } from './middleware/errorHandler.ts';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

dotenv.config();

import crypto from 'crypto';
if (!global.ADMIN_SECRET_FALLBACK) global.ADMIN_SECRET_FALLBACK = crypto.randomUUID();
const app = express();

// Social Crawler / Facebook Post Card Handler for Article URLs
const EARNING_ARTICLE_PATHS = [
  '/online-earning-in-pakistan',
  '/article/online-earning-in-pakistan',
  '/article'
];

const CHATGPT_GEMINI_PATHS = [
  '/chatgpt-gemini-free-credits',
  '/article/chatgpt-gemini-free-credits'
];

app.get(CHATGPT_GEMINI_PATHS, (req, res, next) => {
  const userAgent = req.headers['user-agent'] || '';
  const isSocialCrawler = /facebookexternalhit|Facebot|Twitterbot|LinkedInBot|WhatsApp|TelegramBot|Slackbot|Discordbot/i.test(userAgent);

  if (isSocialCrawler) {
    const articleTitle = "ChatGPT & Gemini Unlimited Credits Free";
    const articleDesc = "Get ChatGPT & Gemini Unlimited Credits Free in 2026! Complete step-by-step guide to get unlimited free AI API credits, Google Gemini 2.5 Flash tokens, OpenAI developer access, and high-speed endpoints with zero cost.";
    const articleImg = "https://cdn.phototourl.com/member/2026-09-28-884a9c6a-81ea-4999-aa49-3fdc5128269b.jpg";
    const articleUrl = "https://ai-hub-bykhantech.netlify.app/chatgpt-gemini-free-credits";

    const crawlerHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${articleTitle} | AI HUB</title>
  <meta name="description" content="${articleDesc}" />
  <meta property="og:site_name" content="AI HUB" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${articleTitle}" />
  <meta property="og:description" content="${articleDesc}" />
  <meta property="og:url" content="${articleUrl}" />
  <meta property="og:image" content="${articleImg}" />
  <meta property="og:image:secure_url" content="${articleImg}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="ChatGPT & Gemini Unlimited Credits Free" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${articleTitle}" />
  <meta name="twitter:description" content="${articleDesc}" />
  <meta name="twitter:image" content="${articleImg}" />
</head>
<body>
  <h1>${articleTitle}</h1>
  <p>${articleDesc}</p>
  <img src="${articleImg}" alt="ChatGPT & Gemini Unlimited Credits Free" />
</body>
</html>`;

    return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(crawlerHtml);
  }

  next();
});

app.get(EARNING_ARTICLE_PATHS, (req, res, next) => {
  const userAgent = req.headers['user-agent'] || '';
  const isSocialCrawler = /facebookexternalhit|Facebot|Twitterbot|LinkedInBot|WhatsApp|TelegramBot|Slackbot|Discordbot/i.test(userAgent);

  if (isSocialCrawler) {
    const articleTitle = "Online Earnings in Pakistan – Complete Guide & Proven Methods 2026";
    const articleDesc = "Discover 10+ proven, reliable online earning methods in Pakistan: Freelancing, YouTube, Blogging, E-commerce, Affiliate Marketing & Local Payment Withdrawals (JazzCash, SadaPay).";
    const articleImg = "https://cdn.phototourl.com/member/2026-09-24-b86d33d6-0ea4-4a51-ba46-7ae45e1da67f.jpg";

    const crawlerHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${articleTitle} | AI HUB</title>
  <meta name="description" content="${articleDesc}" />
  <meta property="og:site_name" content="AI HUB" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${articleTitle}" />
  <meta property="og:description" content="${articleDesc}" />
  <meta property="og:image" content="${articleImg}" />
  <meta property="og:image:secure_url" content="${articleImg}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Online Earnings in Pakistan" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${articleTitle}" />
  <meta name="twitter:description" content="${articleDesc}" />
  <meta name="twitter:image" content="${articleImg}" />
</head>
<body>
  <h1>${articleTitle}</h1>
  <p>${articleDesc}</p>
  <img src="${articleImg}" alt="Online Earnings in Pakistan" />
</body>
</html>`;

    return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(crawlerHtml);
  }

  next();
});

// Request size limit for multimodal uploads (images/documents)
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));
app.use(cookieParser());

// Request throttling & abuse protection on API routes
app.use('/api', rateLimiter);

// API Routes
app.use('/api', healthRouter);
app.use('/api/admin', adminRouter);
app.use('/api/ai', aiRouter);

// Centralized API error handling
app.use('/api', errorHandler);

export { app };
