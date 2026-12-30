import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PUBLIC_TOOLS_REGISTRY } from '../registry/toolsRegistry';
import { ToolExecutor } from '../components/ToolExecutor';
import { storageService } from '../services/storageService';
import { ArrowLeft, Bookmark, Check, Share2, ShieldCheck, AlertCircle } from 'lucide-react';
import type { ToolDefinition } from '../types/tools';
import { STATUS_DESCRIPTIONS } from '../types/tools';
import { ADSTERRA_CONFIG } from '../config/adsterraConfig';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { NativeBannerAd } from '../components/ads/NativeBannerAd';
import { SmartlinkPromo } from '../components/ads/SmartlinkPromo';

export function ToolDetailsPage() {
  const { toolId } = useParams();
  const [tool, setTool] = useState<ToolDefinition | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (toolId) {
      const found = PUBLIC_TOOLS_REGISTRY.find(t => t.id === toolId);
      if (found) {
        setTool(found);
        setIsFavorite(storageService.isFavorite(found.id));
        storageService.addHistory(found.id, 'Viewed Tool');
      } else {
        setTool(null);
      }
      setIsLoaded(true);
    }
  }, [toolId]);

  if (!isLoaded) return null;

  if (!tool) {
    return (
      <div className="max-w-xl mx-auto p-12 text-center glass-panel rounded-3xl space-y-4 my-12 relative z-10 animate-in fade-in duration-500">
        <div className="w-16 h-16 rounded-2xl bg-[var(--color-ai-soft)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[var(--color-ai-dark-purple)] mx-auto mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-[var(--color-ai-primary-text)]">
          Tool Not Available
        </h2>
        <p className="text-sm text-[var(--color-ai-muted-text)] leading-relaxed">
          The requested tool is not available. Please explore our verified active tools in the directory.
        </p>
        <div className="pt-4 flex justify-center gap-4">
          <Link to="/tools" className="ai-btn-primary px-6 py-2.5 rounded-xl font-medium text-sm">
            Browse All Tools
          </Link>
          <Link to="/" className="ai-btn-secondary px-6 py-2.5 rounded-xl font-medium text-sm">
            Go to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const toggleFavorite = () => {
    const status = storageService.toggleFavorite(tool.id);
    setIsFavorite(status);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const statusMeta = STATUS_DESCRIPTIONS[tool.status];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'A':
        return 'border-[var(--color-ai-purple)] text-[var(--color-ai-dark-purple)] bg-[rgba(139,92,246,0.1)]';
      case 'F':
        return 'border-[var(--color-ai-green)] text-[var(--color-ai-green)] bg-[rgba(57,255,136,0.1)]';
      default:
        return 'border-[var(--color-ai-border)] text-[var(--color-ai-muted-text)] bg-[var(--color-ai-lavender)]';
    }
  };

  const getStatusBoxStyle = (status: string) => {
    switch (status) {
      case 'A':
        return 'border-[var(--color-ai-purple)] bg-[rgba(139,92,246,0.05)] text-[var(--color-ai-dark-purple)] shadow-[0_0_15px_rgba(139,92,246,0.1)]';
      case 'F':
        return 'border-[var(--color-ai-green)] bg-[rgba(57,255,136,0.05)] text-[var(--color-ai-green)] shadow-[0_0_15px_rgba(57,255,136,0.1)]';
      default:
        return 'border-[var(--color-ai-border)] bg-[rgba(139,92,246,0.05)] text-[var(--color-ai-dark-purple)]';
    }
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col xl:flex-row items-start justify-center gap-8 relative z-10 animate-in fade-in duration-500">
      {/* Main Tool Column */}
      <div className="flex-1 w-full max-w-4xl space-y-6">
        {/* Breadcrumb & Back */}
        <div className="flex items-center justify-between gap-2 text-sm text-[var(--color-ai-muted-text)]">
          <div className="flex items-center gap-2 truncate">
            <Link to="/tools" className="flex items-center gap-1 hover:text-[var(--color-ai-primary-text)] transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Directory</span>
            </Link>
            <span>&bull;</span>
            <Link to={`/category/${encodeURIComponent(tool.category.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`} className="hover:text-[var(--color-ai-primary-text)] transition-colors">
              {tool.category}
            </Link>
            <span>&bull;</span>
            <span className="text-[var(--color-ai-dark-purple)] truncate">{tool.name}</span>
          </div>

          <div className="hidden sm:block shrink-0">
            <SmartlinkPromo variant="pill" text="Offers" />
          </div>
        </div>

        {/* Header section */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[rgba(139,92,246,0.05)] to-transparent pointer-events-none"></div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 relative z-10">
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border ${getStatusStyle(tool.status)}`}>
                  {tool.status === 'A' ? 'AI Powered' : 'Local Browser Tool'}
                </span>
                {tool.apiRequired === 'gemini' && (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border border-[var(--color-ai-purple)] bg-[rgba(139,92,246,0.1)] text-[var(--color-ai-dark-purple)]">
                    Powered by Gemini
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--color-ai-primary-text)] tracking-tight drop-shadow-lg">
                {tool.name}
              </h1>

              <p className="text-base text-[var(--color-ai-muted-text)] leading-relaxed max-w-2xl">
                {tool.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={copyShareLink}
                className="flex items-center justify-center gap-2 p-3 rounded-xl border border-[rgba(139,92,246,0.2)] bg-[var(--color-ai-deep)] hover:bg-[rgba(139,92,246,0.1)] hover:border-[var(--color-ai-purple)] text-[var(--color-ai-dark-purple)] transition-all duration-300 shadow-[0_0_10px_rgba(139,92,246,0.05)] active:scale-95"
                title="Share Tool"
              >
                {copiedLink ? <Check className="w-5 h-5 text-[var(--color-ai-green)]" /> : <Share2 className="w-5 h-5" />}
              </button>
              <button
                onClick={toggleFavorite}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all duration-300 active:scale-95 shadow-[0_0_10px_rgba(139,92,246,0.05)] ${
                  isFavorite
                    ? 'border-[var(--color-ai-purple)] bg-[rgba(139,92,246,0.2)] text-[var(--color-ai-primary-text)] shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                    : 'border-[rgba(139,92,246,0.2)] bg-[var(--color-ai-deep)] hover:bg-[rgba(139,92,246,0.1)] hover:border-[var(--color-ai-purple)] text-[var(--color-ai-dark-purple)]'
                }`}
                title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
              >
                <Bookmark className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Status Context Box */}
          <div className={`mt-6 p-4 rounded-xl border flex items-start gap-3 relative z-10 ${getStatusBoxStyle(tool.status)}`}>
            <ShieldCheck className="w-5 h-5 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-bold tracking-tight">{statusMeta ? statusMeta.label : 'Active Tool'}</h4>
              <p className="text-xs mt-1 opacity-90 leading-relaxed">{statusMeta ? statusMeta.description : 'Fully functional and ready to use.'}</p>
            </div>
          </div>
        </div>

        {/* Tool Execution Area */}
        <div className="glass-panel rounded-3xl border border-[rgba(139,92,246,0.2)] overflow-hidden mb-6 relative z-10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <div className="p-2 sm:p-4">
            <ToolExecutor tool={tool} hideHeader={true} />
          </div>
        </div>

        {/* Adsterra Medium Rectangle 300x250 (Unit #6) + Smartlink Card */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 my-6">
          <AdsterraBanner
            adKey={ADSTERRA_CONFIG.banner300x250.key}
            width={ADSTERRA_CONFIG.banner300x250.width}
            height={ADSTERRA_CONFIG.banner300x250.height}
            label="Sponsored Partner"
          />
          <div className="w-full sm:max-w-xs self-stretch flex">
            <SmartlinkPromo variant="card" className="w-full" />
          </div>
        </div>

        {/* Adsterra Native Banner 4:1 (Unit #2 - ID: 31355325) */}
        <NativeBannerAd title="Recommended Tools & Tech Deals" />

        {/* Related Tools */}
        {(() => {
          const relatedTools = PUBLIC_TOOLS_REGISTRY
            .filter(t => t.category === tool.category && t.id !== tool.id)
            .slice(0, 2);

          if (relatedTools.length === 0) return null;

          return (
            <div className="pt-8 border-t border-[rgba(139,92,246,0.1)] relative z-10">
              <h3 className="text-xl font-bold text-[var(--color-ai-primary-text)] mb-6 tracking-tight">Related {tool.category} Tools</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedTools.map(related => (
                  <Link
                    key={related.id}
                    to={`/tool/${related.id}`}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-[#5B3B91] bg-gradient-to-br from-[#21163D] to-[#2A1A4A] hover:-translate-y-1 hover:border-[#7e56c9] hover:shadow-[0_8px_30px_rgba(91,59,145,0.25)] transition-all duration-300 group overflow-hidden relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[rgba(139,92,246,0.15)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    <div className="relative z-10 w-10 h-10 rounded-xl bg-[#180F2E] border border-[#3D276A] flex items-center justify-center shrink-0 group-hover:border-[#5B3B91] group-hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all duration-300">
                      <span className="font-bold text-[#A78BFA] group-hover:text-white transition-colors">#</span>
                    </div>
                    <div className="relative z-10">
                      <h4 className="font-semibold text-white group-hover:text-[#A78BFA] transition-colors">
                        {related.name}
                      </h4>
                      <p className="text-xs text-[#D8D0E8] mt-1.5 line-clamp-2 leading-relaxed">{related.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Right-Side Skyscraper Sidebar on Desktop (Unit #8: 160x600) */}
      <aside className="hidden xl:flex flex-col items-center shrink-0 sticky top-24 space-y-4">
        <AdsterraBanner
          adKey={ADSTERRA_CONFIG.banner160x600.key}
          width={ADSTERRA_CONFIG.banner160x600.width}
          height={ADSTERRA_CONFIG.banner160x600.height}
          label="Skyscraper Sponsor"
        />
        <div className="w-[160px]">
          <SmartlinkPromo variant="pill" text="AI Deals" className="w-full justify-center" />
        </div>
      </aside>
    </div>
  );
}
