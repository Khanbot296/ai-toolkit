import { memo } from 'react';
import { ADSTERRA_CONFIG } from '../../config/adsterraConfig';
import { ExternalLink, Flame, Sparkles } from 'lucide-react';

interface SmartlinkButtonProps {
  className?: string;
  variant?: 'pill' | 'banner' | 'card';
  text?: string;
}

export const SmartlinkPromo = memo(function SmartlinkPromo({
  className = '',
  variant = 'pill',
  text = 'Trending Deals',
}: SmartlinkButtonProps) {
  const url = ADSTERRA_CONFIG.smartlink.url;

  if (variant === 'pill') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[rgba(139,92,246,0.25)] to-[rgba(168,85,247,0.25)] hover:from-[rgba(139,92,246,0.4)] hover:to-[rgba(168,85,247,0.4)] text-[var(--color-ai-primary-text)] border border-[var(--color-ai-purple)] shadow-[0_0_12px_rgba(139,92,246,0.3)] hover:scale-105 active:scale-95 transition-all duration-200 group ${className}`}
        title="Sponsored Deals"
      >
        <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>{text}</span>
        <ExternalLink className="w-3 h-3 text-[var(--color-ai-muted-text)] group-hover:text-white transition-colors" />
      </a>
    );
  }

  if (variant === 'banner') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`block p-4 rounded-2xl bg-gradient-to-r from-[#2A174E] via-[#1E1138] to-[#251342] border border-[rgba(139,92,246,0.3)] hover:border-[var(--color-ai-purple)] shadow-[0_4px_25px_rgba(139,92,246,0.2)] transition-all duration-300 group relative overflow-hidden ${className}`}
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
          <Sparkles className="w-24 h-24 text-[var(--color-ai-purple)]" />
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-[rgba(139,92,246,0.2)] border border-[rgba(139,92,246,0.3)] flex items-center justify-center text-amber-400 shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Sponsored Promotion
              </span>
              <h4 className="text-sm font-bold text-white group-hover:text-[var(--color-ai-light-purple)] transition-colors">
                Discover Exclusive AI Tools, Cloud Credits & Software Deals
              </h4>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[rgba(139,92,246,0.2)] group-hover:bg-[var(--color-ai-purple)] text-white text-xs font-semibold border border-[rgba(139,92,246,0.4)] transition-all">
            <span>Explore Offers</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </div>
      </a>
    );
  }

  // Card variant
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-5 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.2)] hover:border-[var(--color-ai-purple)] hover:shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-all duration-300 flex flex-col justify-between group ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Featured Partner
          </span>
          <ExternalLink className="w-4 h-4 text-[var(--color-ai-muted-text)] group-hover:text-[var(--color-ai-light-purple)] transition-colors" />
        </div>
        <h4 className="font-bold text-sm text-[var(--color-ai-primary-text)] group-hover:text-[var(--color-ai-dark-purple)] transition-colors mb-1">
          Top Rated AI & Tech Perks
        </h4>
        <p className="text-xs text-[var(--color-ai-muted-text)] leading-relaxed">
          Access curated tech services, promotional developer bonuses, and tools.
        </p>
      </div>
      <div className="mt-4 pt-3 border-t border-[rgba(139,92,246,0.15)] flex items-center justify-between text-xs text-[var(--color-ai-dark-purple)] font-semibold">
        <span>Claim Now</span>
        <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
      </div>
    </a>
  );
});
