import { Link, useNavigate } from 'react-router-dom';
import { Search, Zap, Shield, Sparkles, LayoutGrid, ArrowRight, TrendingUp, BookOpen } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { PUBLIC_TOOLS_REGISTRY, PUBLIC_TOOL_CATEGORIES } from '../registry/toolsRegistry';
import { ToolCard } from '../components/ToolCard';
import { ADSTERRA_CONFIG } from '../config/adsterraConfig';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { NativeBannerAd } from '../components/ads/NativeBannerAd';
import { SmartlinkPromo } from '../components/ads/SmartlinkPromo';

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tools?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const featuredTools = PUBLIC_TOOLS_REGISTRY.filter(t => t.featured).slice(0, 6);
  const displayFeatured = featuredTools.length > 0 ? featuredTools : PUBLIC_TOOLS_REGISTRY.slice(0, 6);
  const categories = PUBLIC_TOOL_CATEGORIES.slice(0, 8);
  const totalCount = PUBLIC_TOOLS_REGISTRY.length;

  return (
    <div className="space-y-16 pb-12 relative z-10 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="text-center pt-16 pb-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto flex flex-col items-center">
        <img
          src="/logo.png"
          alt="AI HUB"
          className="w-24 h-24 sm:w-32 sm:h-32 object-contain mb-6 animate-pulse"
          style={{ animationDuration: '3s' }}
        />
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(139,92,246,0.2)] bg-[rgba(139,92,246,0.05)] text-[var(--color-ai-dark-purple)] text-xs font-semibold uppercase tracking-widest mb-8">
          <Sparkles className="w-3.5 h-3.5" /> AI HUB Live
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-[var(--color-ai-primary-text)] tracking-tight mb-6 drop-shadow-xl">
          The Ultimate Suite of{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-ai-light-purple)] to-[var(--color-ai-purple)]">
            AI Tools
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-[var(--color-ai-muted-text)] mb-8 max-w-2xl mx-auto leading-relaxed">
          Access over {totalCount} verified professional AI utilities, coding assistants, and generators in one secure, privacy-first platform.
        </p>

        <form onSubmit={handleSearch} className="w-full max-w-2xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-[var(--color-ai-muted-text)] group-focus-within:text-[var(--color-ai-dark-purple)] transition-colors duration-300" />
          </div>
          <input
            type="text"
            className="block w-full pl-14 pr-32 py-5 text-base sm:text-lg rounded-2xl border border-[rgba(139,92,246,0.2)] bg-[rgba(255,255,255,0.7)] text-[var(--color-ai-primary-text)] backdrop-blur-md focus:outline-hidden focus:border-[var(--color-ai-purple)] focus:ring-1 focus:ring-[var(--color-ai-purple)] shadow-[0_4px_30px_rgba(167,139,250,0.15)] transition-all duration-300"
            placeholder="What do you want to create today?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute inset-y-2 right-2">
            <button
              type="submit"
              className="ai-btn-primary h-full px-8 rounded-xl font-semibold flex items-center justify-center cursor-pointer"
            >
              Search
            </button>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--color-ai-muted-text)] font-medium">
          <span className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[var(--color-ai-green)]" /> Secure Server Processing
          </span>
          <span className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[var(--color-ai-purple)]" /> Instant Results
          </span>
          <span className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-[var(--color-ai-dark-purple)]" /> {totalCount} Active Tools
          </span>
        </div>

        {/* Adsterra Smartlink Promotion Banner (Unit #4) */}
        <div className="w-full max-w-2xl mt-8">
          <SmartlinkPromo variant="banner" />
        </div>
      </section>

      {/* Featured Editorial Guides */}
      <section className="max-w-5xl mx-auto px-4 space-y-6">
        {/* Guide 1: ChatGPT & Gemini Unlimited Credits Free */}
        <Link
          to="/chatgpt-gemini-free-credits"
          className="group block relative rounded-3xl overflow-hidden border border-purple-500/30 bg-gradient-to-r from-[#170e2f] via-[#241344] to-[#170e2f] p-6 sm:p-8 hover:border-purple-400 shadow-[0_10px_35px_rgba(168,85,247,0.2)] hover:shadow-[0_15px_45px_rgba(168,85,247,0.35)] transition-all duration-300"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 flex-1 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" /> 2026 Free AI Access Guide
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors">
                ChatGPT & Gemini Unlimited Credits Free
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                Get unlimited free AI API credits, Google Gemini 2.5 Flash tokens, OpenAI trials, and high-speed developer endpoints with zero payment method.
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs font-bold text-purple-300">
                <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> 7 Min Read</span>
                <span>&bull;</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform text-white">
                  Read Full Guide <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* Thumbnail preview */}
            <div className="w-full md:w-56 h-36 rounded-2xl overflow-hidden shrink-0 border border-purple-500/30 relative group-hover:scale-105 transition-transform duration-300">
              <img
                src="https://cdn.phototourl.com/member/2026-09-28-884a9c6a-81ea-4999-aa49-3fdc5128269b.jpg"
                alt="ChatGPT & Gemini Unlimited Credits Free Preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Link>

        {/* Guide 2: Online Earnings in Pakistan */}
        <Link
          to="/online-earning-in-pakistan"
          className="group block relative rounded-3xl overflow-hidden border border-[rgba(139,92,246,0.3)] bg-gradient-to-r from-[#1F123B] via-[#2A174E] to-[#1F123B] p-6 sm:p-8 hover:border-[var(--color-ai-purple)] shadow-[0_10px_35px_rgba(139,92,246,0.2)] hover:shadow-[0_15px_45px_rgba(139,92,246,0.35)] transition-all duration-300"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 flex-1 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" /> Special Editorial Guide
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-[var(--color-ai-light-purple)] transition-colors">
                Online Earnings in Pakistan: Complete Guide & 10+ Proven Methods
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                A realistic, skill-first roadmap to earning in US Dollars & PKR. Learn Freelancing, YouTube, Blogging, E-commerce & Local Withdrawals (JazzCash, SadaPay).
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs font-bold text-[var(--color-ai-light-purple)]">
                <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> 10 Min Read</span>
                <span>&bull;</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform text-white">
                  Read Full Guide <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* Thumbnail preview */}
            <div className="w-full md:w-56 h-36 rounded-2xl overflow-hidden shrink-0 border border-[rgba(139,92,246,0.25)] relative group-hover:scale-105 transition-transform duration-300">
              <img
                src="https://cdn.phototourl.com/member/2026-09-24-b86d33d6-0ea4-4a51-ba46-7ae45e1da67f.jpg"
                alt="Online Earnings in Pakistan Preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Link>
      </section>

      {/* Featured Tools */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-ai-primary-text)] flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[var(--color-ai-dark-purple)]" /> Featured AI Tools
            </h2>
            <p className="text-sm text-[var(--color-ai-muted-text)] mt-1">Our most powerful and popular utilities.</p>
          </div>
          <Link
            to="/tools"
            className="hidden sm:flex items-center gap-1 text-sm font-semibold text-[var(--color-ai-dark-purple)] hover:text-[var(--color-ai-purple)] transition-colors"
          >
            View all {totalCount} tools <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayFeatured.map(tool => (
            <ToolCard key={tool.id} tool={tool} onSelect={() => navigate(`/tool/${tool.id}`)} />
          ))}
        </div>

        <div className="mt-6 sm:hidden">
          <Link
            to="/tools"
            className="ai-btn-secondary flex items-center justify-center gap-2 w-full py-4 rounded-xl text-sm font-semibold"
          >
            View all {totalCount} tools <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Adsterra Native Banner 4:1 (Unit #2 - ID: 31355325) */}
      <section>
        <NativeBannerAd />
      </section>

      {/* Categories */}
      <section className="glass-panel rounded-3xl p-8 sm:p-12">
        <h2 className="text-2xl font-bold text-[var(--color-ai-primary-text)] text-center mb-10">
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={i}
              to={`/category/${encodeURIComponent(cat.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`}
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.1)] hover:border-[var(--color-ai-purple)] hover:shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all duration-300 group text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[var(--color-ai-dark-purple)] mb-3 group-hover:scale-110 group-hover:border-[var(--color-ai-purple)] group-hover:text-[var(--color-ai-light-purple)] transition-all duration-300">
                <LayoutGrid className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-sm text-[var(--color-ai-primary-text)] group-hover:text-[var(--color-ai-dark-purple)] transition-colors">
                {cat}
              </h3>
              <p className="text-xs text-[var(--color-ai-muted-text)] mt-1">
                {PUBLIC_TOOLS_REGISTRY.filter(t => t.category === cat).length} tools
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Adsterra Medium Rectangle 300x250 (Unit #6) + 468x60 (Unit #5) Banner Showcase */}
      <section className="glass-panel rounded-3xl p-8 flex flex-col md:flex-row items-center justify-around gap-6">
        <div className="flex flex-col items-center">
          <AdsterraBanner
            adKey={ADSTERRA_CONFIG.banner300x250.key}
            width={ADSTERRA_CONFIG.banner300x250.width}
            height={ADSTERRA_CONFIG.banner300x250.height}
            label="Featured Partner (300x250)"
          />
        </div>
        <div className="flex flex-col items-center space-y-4">
          <div className="hidden sm:block">
            <AdsterraBanner
              adKey={ADSTERRA_CONFIG.banner468x60.key}
              width={ADSTERRA_CONFIG.banner468x60.width}
              height={ADSTERRA_CONFIG.banner468x60.height}
              label="Tech Deals (468x60)"
            />
          </div>
          <SmartlinkPromo variant="card" />
        </div>
      </section>
    </div>
  );
}
