import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Share2,
  Bookmark,
  Check,
  Clock,
  Calendar,
  User,
  ArrowRight,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Laptop,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Calculator,
  Terminal,
  Cpu,
  Zap,
  Key,
  Layers,
  Copy,
} from 'lucide-react';
import { ADSTERRA_CONFIG } from '../config/adsterraConfig';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { NativeBannerAd } from '../components/ads/NativeBannerAd';
import { SmartlinkPromo } from '../components/ads/SmartlinkPromo';

export function ChatGptGeminiFreeCreditsPage() {
  const [copied, setCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Interactive Token / Savings Calculator State
  const [dailyQueries, setDailyQueries] = useState(150);
  const [modelType, setModelType] = useState<'chatgpt_4o' | 'gemini_flash' | 'claude_haiku'>('gemini_flash');

  const facebookArticleUrl = 'https://ai-hub-bykhantech.netlify.app/chatgpt-gemini-free-credits';
  const featuredImageUrl = 'https://cdn.phototourl.com/member/2026-09-28-884a9c6a-81ea-4999-aa49-3fdc5128269b.jpg';

  useEffect(() => {
    // Scroll progress listener
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Dynamic SEO update for document title & meta tags in browser
    document.title = 'ChatGPT & Gemini Unlimited Credits Free – 100% Working 2026 Guide | AI HUB';
    
    // Update OpenGraph in client DOM if needed
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', 'ChatGPT & Gemini Unlimited Credits Free');

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', featuredImageUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', facebookArticleUrl);
  }, [facebookArticleUrl, featuredImageUrl]);

  const copyLinkToClipboard = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(facebookArticleUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const copyCodeSnippet = (snippet: string, key: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(snippet);
      setCodeCopied(key);
      setTimeout(() => setCodeCopied(null), 2000);
    }
  };

  const shareToFacebook = () => {
    const url = encodeURIComponent(facebookArticleUrl);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'noopener,noreferrer,width=600,height=500');
  };

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(
      `🔥 ChatGPT & Gemini Unlimited Credits Free (2026 Working Guide)!\nClaim 100% Free AI API Credits & Unlimited Tokens without Credit Card:\n${facebookArticleUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  // Calculator Estimates for Monthly Savings
  const calculateSavings = () => {
    // Average tokens per query ~ 1,200 tokens
    const tokensPerMonth = dailyQueries * 30 * 1200;
    let costPerMillion = 5.0; // ChatGPT 4o default
    if (modelType === 'gemini_flash') costPerMillion = 0.15; // Extremely cheap or 100% free on AI Studio
    if (modelType === 'claude_haiku') costPerMillion = 1.25;

    const monthlyCostUSD = (tokensPerMonth / 1_000_000) * costPerMillion;
    const monthlyCostPKR = Math.round(monthlyCostUSD * 280);

    return {
      tokens: (tokensPerMonth / 1_000_000).toFixed(1) + 'M',
      savedUSD: Math.round(monthlyCostUSD),
      savedPKR: monthlyCostPKR.toLocaleString(),
    };
  };

  const savings = calculateSavings();

  const pythonSample = `# 100% Free Google AI Studio API (Zero Cost, No Credit Card Required)
import os
from google import genai

# Get your free key from aistudio.google.com/apikey
client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Explain quantum computing in simple terms for a beginner."
)
print(response.text)
`;

  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] pb-24 text-[var(--color-text)]">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Top Breadcrumb & Share Header */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <nav className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)]">
            <Link to="/" className="hover:text-[var(--color-primary)]">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/tools" className="hover:text-[var(--color-primary)]">AI Guides</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[var(--color-text)]">Free Credits Guide</span>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={shareToFacebook}
              className="flex items-center gap-1.5 rounded-lg bg-[#1877F2] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#166fe5]"
              title="Share on Facebook"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Facebook Share</span>
            </button>
            <button
              onClick={shareToWhatsApp}
              className="flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#20ba5a]"
              title="Share on WhatsApp"
            >
              <span>WhatsApp</span>
            </button>
            <button
              onClick={copyLinkToClipboard}
              className="flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] shadow-sm hover:bg-[var(--color-border)]/30"
              title="Copy Article Link"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green-500" />
                  <span className="text-green-500">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
        {/* Top Adsterra Leaderboard Banner (728x90 desktop / 320x50 mobile) */}
        <div className="mb-8 flex justify-center">
          <div className="hidden md:block">
            <AdsterraBanner unitKey="banner728x90" />
          </div>
          <div className="block md:hidden">
            <AdsterraBanner unitKey="banner320x50" />
          </div>
        </div>

        {/* Article Header */}
        <header className="mb-8 text-center sm:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-purple-400">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>2026 VERIFIED & WORKING AI METHOD</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">
            ChatGPT & Gemini Unlimited Credits Free
          </h1>
          <p className="mt-3 text-lg font-medium text-[var(--color-text-secondary)] sm:text-xl">
            The Ultimate Step-by-Step Blueprint to Get 100% Free AI API Credits, Unlimited Gemini 2.5 Flash Tokens, OpenAI Free Quotas & High-Speed Endpoints Without Paying a Single Cent.
          </p>

          {/* Author and Metadata Info */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-y border-[var(--color-border)] py-3 text-xs text-[var(--color-text-secondary)] sm:justify-start">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 font-bold text-white">
                AI
              </div>
              <span className="font-semibold text-[var(--color-text)]">AI HUB Research Lab</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>Updated: September 2026</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>7 min read</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <CheckCircle2 className="h-4 w-4" />
              <span>100% Tested & No Credit Card Needed</span>
            </div>
          </div>
        </header>

        {/* Featured Image with Exact URL matching Facebook Scraper Card */}
        <div className="relative mb-10 overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-2xl">
          <img
            src={featuredImageUrl}
            alt="ChatGPT & Gemini Unlimited Credits Free"
            className="h-auto w-full object-cover transition-transform duration-300 hover:scale-[1.01]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
            <span className="font-medium bg-black/60 backdrop-blur-md px-3 py-1 rounded-md">
              Official Attached Preview Card for Facebook
            </span>
            <span className="bg-purple-600/90 backdrop-blur-md px-3 py-1 rounded-md font-bold">
              Exclusive 2026 Edition
            </span>
          </div>
        </div>

        {/* Smartlink Instant Claim Banner */}
        <div className="mb-10">
          <SmartlinkPromo
            title="⚡ Want Immediate Free High-Speed AI API Access?"
            description="Click below to unlock fast free tokens and bonus computational servers directly without waiting in line."
            buttonText="Claim Free AI Access Key Now"
          />
        </div>

        {/* Main Content Layout with Sticky Sidebar */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Main Article Body (2 columns on lg) */}
          <div className="space-y-10 lg:col-span-2">
            {/* Quick Summary Box */}
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-indigo-400">
                <Zap className="h-5 w-5" />
                Quick Highlights of What You Will Learn
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-text-secondary)]">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                  <span><strong>Google AI Studio Gemini Forever Free Tier:</strong> How to get 15 to 60 Requests Per Minute (RPM) and up to 1 Billion Free Monthly Tokens legitimately.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                  <span><strong>ChatGPT / OpenAI Free Quotas & Trials:</strong> Accessing OpenAI models via free developer gateways, OpenRouter free router keys, and GitHub Student Pack.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                  <span><strong>Groq Cloud & Hugging Face Free Inference:</strong> Running Llama-3.3 70B & DeepSeek R1 models at 300+ tokens/sec with 0 cost.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                  <span><strong>No Credit Card Verification:</strong> Methods that don't block Pakistani or international debit cards.</span>
                </li>
              </ul>
            </div>

            {/* Section 1: The Google Gemini Unlimited Secret */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">
                1. Google Gemini 2.5 & 1.5 Flash – 100% Free Forever Tier
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Most people don't know that <strong>Google AI Studio</strong> provides the most generous free AI tier in the world today. While OpenAI charges $20/month for ChatGPT Plus or requires a credit card for API usage, Google allows developers, students, and creators to use state-of-the-art Gemini models completely free of charge.
              </p>
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <span className="text-xs font-bold uppercase text-purple-400">Gemini 2.5 Flash</span>
                  <div className="mt-1 text-2xl font-black text-[var(--color-text)]">15 RPM Free</div>
                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    15 requests per minute, 1 Million Token context window, multimodal (text, audio, video, images) with ZERO payment method required.
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <span className="text-xs font-bold uppercase text-blue-400">Gemini 1.5 Pro</span>
                  <div className="mt-1 text-2xl font-black text-[var(--color-text)]">2 RPM / 50 RPD</div>
                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    Massive 2 Million Token context window. Perfect for uploading entire books, videos, and complex software codebases without cost.
                  </p>
                </div>
              </div>

              <h4 className="font-semibold text-[var(--color-text)] pt-2">Step-by-step to get your Gemini API Key in 60 seconds:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li>Head over to <code className="bg-[var(--color-border)]/50 px-1.5 py-0.5 rounded text-indigo-400">aistudio.google.com</code> using your standard Google Gmail account.</li>
                <li>Accept the developer terms (no billing or credit card is required!).</li>
                <li>Click on the blue button that says <strong>"Get API key"</strong> on the left sidebar.</li>
                <li>Click <strong>"Create API key in new project"</strong> and copy your key immediately.</li>
                <li>Store it securely in your <code className="bg-[var(--color-border)]/50 px-1.5 py-0.5 rounded text-indigo-400">.env</code> file.</li>
              </ol>

              {/* Code Snippet Box */}
              <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[#0d1117] text-white">
                <div className="flex items-center justify-between border-b border-gray-800 bg-[#161b22] px-4 py-2 text-xs">
                  <span className="flex items-center gap-2 font-mono text-gray-400">
                    <Terminal className="h-3.5 w-3.5 text-blue-400" />
                    python_free_gemini.py
                  </span>
                  <button
                    onClick={() => copyCodeSnippet(pythonSample, 'python')}
                    className="flex items-center gap-1 text-gray-400 hover:text-white"
                  >
                    {codeCopied === 'python' ? (
                      <Check className="h-3.5 w-3.5 text-green-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{codeCopied === 'python' ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono overflow-x-auto text-emerald-400">
                  {pythonSample}
                </pre>
              </div>
            </section>

            {/* Adsterra Native Banner Unit 4:1 */}
            <div className="my-8">
              <NativeBannerAd />
            </div>

            {/* Section 2: ChatGPT Free Credits & Alternative Gateways */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">
                2. ChatGPT & OpenAI Credits Without Paying for Plus
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                While OpenAI doesn't give unlimited free API credits on its paid playground anymore, you can still access ChatGPT-4o and o1 reasoning models with 100% free credits through legitimate developer alliances:
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-[var(--color-text)]">Method A: GitHub Student Developer Pack ($100 to $200 Credits)</h3>
                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400">High Value</span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    If you are a student or have an <code className="bg-[var(--color-border)]/50 px-1 py-0.5 rounded text-purple-400">.edu</code> email address (or student card verification), GitHub provides the Student Pack which includes $100 free Microsoft Azure credits (which unlocks OpenAI models) plus 1 year free GitHub Copilot!
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-[var(--color-text)]">Method B: OpenRouter Free Models Router</h3>
                    <span className="rounded bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-400">Instant Access</span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    OpenRouter (<code className="bg-[var(--color-border)]/50 px-1 py-0.5 rounded text-blue-400">openrouter.ai</code>) offers over 20+ models completely free with zero credit balance. Filter by <span className="font-semibold text-white">":free"</span> in the model name (such as <code className="text-xs bg-[var(--color-border)]/50 p-1 rounded">meta-llama/llama-3.3-70b-instruct:free</code>) and send requests using standard OpenAI SDK formats.
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-[var(--color-text)]">Method C: GroqCloud Ultra-Fast Free Tier</h3>
                    <span className="rounded bg-purple-500/10 px-2 py-0.5 text-xs font-semibold text-purple-400">300+ Tokens/sec</span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    Groq uses custom LPU hardware to run DeepSeek R1, Llama 3.3, and Mixtral. They provide 30 requests per minute and 14,400 requests per day 100% free with no credit card required.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Token Cost & Savings Calculator */}
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-text)]">Interactive Free Credit Savings Calculator</h3>
                  <p className="text-xs text-[var(--color-text-secondary)]">Calculate how much money you save each month by using free tier credits.</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)]">
                    Daily AI Queries / Prompts: <span className="text-[var(--color-text)] font-bold">{dailyQueries} prompts/day</span>
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="1000"
                    step="10"
                    value={dailyQueries}
                    onChange={(e) => setDailyQueries(Number(e.target.value))}
                    className="mt-3 w-full accent-purple-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[var(--color-text-secondary)] mt-1">
                    <span>10 (Casual)</span>
                    <span>500 (Heavy)</span>
                    <span>1,000 (Developer)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)]">
                    Target AI Model:
                  </label>
                  <select
                    value={modelType}
                    onChange={(e) => setModelType(e.target.value as any)}
                    className="mt-2 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-purple-500 focus:outline-none"
                  >
                    <option value="gemini_flash">Google Gemini 2.5 Flash (Free Tier)</option>
                    <option value="chatgpt_4o">OpenAI ChatGPT-4o Equivalent</option>
                    <option value="claude_haiku">Claude 3.5 Haiku Equivalent</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl bg-[var(--color-bg)] p-4 text-center border border-[var(--color-border)]">
                <div>
                  <div className="text-xs text-[var(--color-text-secondary)]">Monthly Tokens</div>
                  <div className="mt-1 text-lg font-bold text-[var(--color-text)]">{savings.tokens}</div>
                </div>
                <div>
                  <div className="text-xs text-[var(--color-text-secondary)]">Saved in USD</div>
                  <div className="mt-1 text-lg font-bold text-emerald-400">${savings.savedUSD} / mo</div>
                </div>
                <div>
                  <div className="text-xs text-[var(--color-text-secondary)]">Saved in PKR</div>
                  <div className="mt-1 text-lg font-bold text-purple-400">Rs. {savings.savedPKR}</div>
                </div>
              </div>
            </section>

            {/* In-Article Banner (468x60 / 300x250) */}
            <div className="my-8 flex justify-center">
              <AdsterraBanner unitKey="banner468x60" />
            </div>

            {/* Section 4: Tips to Never Run Out of Tokens */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">
                3. Pro Tips to Get 100% Free AI Credits Indefinitely
              </h2>
              <div className="space-y-3 text-sm text-[var(--color-text-secondary)]">
                <p>
                  <strong>1. Rotate API Keys Across Google Cloud Projects:</strong> Google AI Studio allows you to create up to 10 distinct cloud projects under one Gmail account. Each project receives its own 15 RPM / 1M token free bucket.
                </p>
                <p>
                  <strong>2. Use System Prompt Compression:</strong> Trim unnecessary instructions or boilerplate code before sending to the model to cut token consumption by 40-60%.
                </p>
                <p>
                  <strong>3. Cache Long Documents:</strong> Both Gemini 1.5 Pro and Gemini 2.5 support Context Caching. If you frequently query a book or code repository, cached tokens are discounted up to 75% or handled within the cache quota.
                </p>
                <p>
                  <strong>4. Use Open-Source Web UIs:</strong> Tools like LibreChat, Open WebUI, or NextChat allow you to plug in your free Gemini or Groq API key directly, giving you a custom ChatGPT Plus interface for $0!
                </p>
              </div>
            </section>

            {/* Section 5: Step-by-Step Activation Checklist */}
            <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)]">
                Free Credit Activation Checklist (5 Steps)
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">1</div>
                  <span>Sign in to <strong>aistudio.google.com</strong> with your Gmail</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">2</div>
                  <span>Generate an API Key for <strong>Gemini 2.5 Flash</strong></span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">3</div>
                  <span>Create an account on <strong>console.groq.com</strong> for backup high-speed inference</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">4</div>
                  <span>Get an <strong>OpenRouter.ai</strong> key for free Llama-3.3 fallback models</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">5</div>
                  <span>Share this guide with friends & colleagues so everyone saves thousands!</span>
                </div>
              </div>

              {/* Social Share Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--color-border)] pt-5">
                <button
                  onClick={shareToFacebook}
                  className="flex items-center gap-2 rounded-lg bg-[#1877F2] px-4 py-2.5 text-xs font-semibold text-white shadow transition hover:bg-[#166fe5]"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Share on Facebook</span>
                </button>
                <button
                  onClick={shareToWhatsApp}
                  className="flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white shadow transition hover:bg-[#20ba5a]"
                >
                  <span>Share on WhatsApp</span>
                </button>
                <button
                  onClick={copyLinkToClipboard}
                  className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-border)]/40"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Link Copied to Clipboard!' : 'Copy Article Link'}</span>
                </button>
              </div>
            </section>
          </div>

          {/* Sidebar Column (1 column on lg) */}
          <div className="space-y-8 lg:col-span-1">
            {/* Adsterra 300x250 Banner */}
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-secondary)] mb-2 block">Sponsored AI Partner</span>
              <div className="flex justify-center">
                <AdsterraBanner unitKey="banner300x250" />
              </div>
            </div>

            {/* Smartlink Direct Call to Action */}
            <div className="rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-500/10 to-transparent p-5 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-purple-400 animate-bounce" />
              <h4 className="mt-3 text-base font-bold text-[var(--color-text)]">
                Instant Free AI Credits Key
              </h4>
              <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
                Bypass long waitlists and get immediate high-speed generation credits via our verified partner link.
              </p>
              <a
                href={ADSTERRA_CONFIG.smartlink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block w-full rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 py-2.5 text-xs font-bold text-white shadow-lg transition hover:from-purple-500 hover:to-indigo-500"
              >
                Access Free Credits Portal
              </a>
            </div>

            {/* Other Popular Articles */}
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <h4 className="font-bold text-[var(--color-text)] text-sm mb-4">Trending Guides on AI HUB</h4>
              <div className="space-y-4">
                <Link
                  to="/online-earning-in-pakistan"
                  className="group block space-y-1 rounded-lg p-2 transition hover:bg-[var(--color-border)]/20"
                >
                  <span className="text-xs font-semibold text-[var(--color-text)] group-hover:text-purple-400">
                    Online Earnings in Pakistan: Complete 2026 Guide
                  </span>
                  <p className="text-[11px] text-[var(--color-text-secondary)] line-clamp-2">
                    Freelancing, YouTube, blogging, e-commerce and local JazzCash/SadaPay withdrawals.
                  </p>
                </Link>

                <Link
                  to="/tools"
                  className="group block space-y-1 rounded-lg p-2 transition hover:bg-[var(--color-border)]/20"
                >
                  <span className="text-xs font-semibold text-[var(--color-text)] group-hover:text-purple-400">
                    Explore 100+ Free AI Tools Directory
                  </span>
                  <p className="text-[11px] text-[var(--color-text-secondary)] line-clamp-2">
                    Image generators, prompt enhancers, code generators, and productivity utilities.
                  </p>
                </Link>
              </div>
            </div>

            {/* Adsterra 160x600 Vertical Banner (Desktop Only) */}
            <div className="hidden lg:flex flex-col items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-secondary)] mb-2 block">Advertisement</span>
              <AdsterraBanner unitKey="banner160x600" />
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 flex justify-center">
          <AdsterraBanner unitKey="banner728x90" />
        </div>
      </div>
    </div>
  );
}
