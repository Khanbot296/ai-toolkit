import { useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { PUBLIC_TOOLS_REGISTRY, PUBLIC_TOOL_CATEGORIES } from '../registry/toolsRegistry';
import { ToolCard } from '../components/ToolCard';
import { ArrowLeft, Sparkles, Folder } from 'lucide-react';
import { ADSTERRA_CONFIG } from '../config/adsterraConfig';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { SmartlinkPromo } from '../components/ads/SmartlinkPromo';

export function CategoryPage() {
  const { categorySlug } = useParams();
  const navigate = useNavigate();

  /* Find original category name from slug */
  const categoryName = useMemo(() => {
    return PUBLIC_TOOL_CATEGORIES.find(cat => cat.toLowerCase().replace(/[^a-z0-9]+/g, '-') === categorySlug );
  }, [categorySlug]);

  const tools = useMemo(() => {
    if (!categoryName) return [];
    return PUBLIC_TOOLS_REGISTRY.filter(t => t.category === categoryName);
  }, [categoryName]);

  const featuredTools = tools.filter(t => t.featured).slice(0, 3);
  const allTools = tools;

  if (!categoryName || tools.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center glass-panel rounded-3xl space-y-4 my-12">
        <div className="w-16 h-16 rounded-2xl bg-[var(--color-ai-soft)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[var(--color-ai-dark-purple)] mx-auto mb-4">
          <Folder className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-[var(--color-ai-primary-text)]">
          {categoryName ? `${categoryName} Unavailable` : 'Category Not Found'}
        </h2>
        <p className="text-sm text-[var(--color-ai-muted-text)] max-w-md mx-auto">
          There are currently no active tools in this category. Browse our verified categories in the directory.
        </p>
        <div className="pt-4 flex justify-center gap-4">
          <Link to="/categories" className="ai-btn-primary px-6 py-2.5 rounded-xl font-medium text-sm">
            View Active Categories
          </Link>
          <Link to="/tools" className="ai-btn-secondary px-6 py-2.5 rounded-xl font-medium text-sm">
            Browse All Tools
          </Link>
        </div>
      </div>
    );
  }

  const aiCount = tools.filter(t => t.status === 'A').length;
  const localCount = tools.filter(t => t.status === 'F').length;

  return (
    <div className="max-w-7xl mx-auto space-y-8 relative z-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between gap-2 text-sm text-[var(--color-ai-muted-text)] mb-2">
        <div className="flex items-center gap-2">
          <Link to="/tools" className="flex items-center gap-1 hover:text-[var(--color-ai-primary-text)] transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Directory</span>
          </Link>
          <span>&bull;</span>
          <Link to="/categories" className="hover:text-[var(--color-ai-primary-text)] transition-colors">Categories</Link>
          <span>&bull;</span>
          <span className="text-[var(--color-ai-dark-purple)] font-medium truncate">Category: {categoryName}</span>
        </div>

        <SmartlinkPromo variant="pill" text="Offers" />
      </div>

      <div className="bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.2)] rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none group-hover:opacity-10 transition-opacity duration-1000">
          <Folder className="w-64 h-64 text-[var(--color-ai-purple)]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(139,92,246,0.1)] to-transparent pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[rgba(139,92,246,0.3)] bg-[rgba(139,92,246,0.1)] text-[var(--color-ai-dark-purple)] text-xs font-bold uppercase tracking-wider mb-4 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
            Category
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight text-[var(--color-ai-primary-text)]">
            {categoryName}
          </h1>
          <p className="text-lg text-[var(--color-ai-muted-text)] leading-relaxed mb-8">
            Explore {tools.length} verified active AI {tools.length === 1 ? 'utility' : 'utilities'} specifically designed for {categoryName.toLowerCase()}.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {aiCount > 0 && (
              <span className="px-4 py-2 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)] text-[var(--color-ai-dark-purple)] text-sm font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> {aiCount} AI {aiCount === 1 ? 'Tool' : 'Tools'}
              </span>
            )}
            {localCount > 0 && (
              <span className="px-4 py-2 rounded-xl bg-[rgba(57,255,136,0.1)] border border-[rgba(57,255,136,0.2)] text-[var(--color-ai-green)] text-sm font-semibold flex items-center gap-2">
                {localCount} Local {localCount === 1 ? 'Tool' : 'Tools'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Adsterra Banner 468x60 (Unit #5) */}
      <div className="flex justify-center w-full my-4">
        <AdsterraBanner
          adKey={ADSTERRA_CONFIG.banner468x60.key}
          width={ADSTERRA_CONFIG.banner468x60.width}
          height={ADSTERRA_CONFIG.banner468x60.height}
          label="Category Sponsor"
        />
      </div>

      {featuredTools.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-[var(--color-ai-primary-text)] flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-[var(--color-ai-purple)]" /> Featured {categoryName} Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} onSelect={() => navigate(`/tool/${tool.id}`)} />
            ))}
          </div>
        </section>
      )}

      {/* Main Grid with Half Skyscraper 160x300 (Unit #7) */}
      <section className="flex flex-col lg:flex-row items-start gap-8">
        <div className="flex-1 w-full">
          <h2 className="text-xl font-bold text-[var(--color-ai-primary-text)] mb-6 flex items-center gap-2">
            <Folder className="w-5 h-5 text-[var(--color-ai-muted-text)]" /> All {categoryName} Tools
            <span className="text-[var(--color-ai-muted-text)] text-sm font-medium">({allTools.length})</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {allTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} onSelect={() => navigate(`/tool/${tool.id}`)} />
            ))}
          </div>
        </div>

        {/* Sidebar Banner 160x300 (Unit #7 - ID: 31355330) */}
        <div className="hidden lg:flex flex-col items-center shrink-0 space-y-4 pt-12">
          <AdsterraBanner
            adKey={ADSTERRA_CONFIG.banner160x300.key}
            width={ADSTERRA_CONFIG.banner160x300.width}
            height={ADSTERRA_CONFIG.banner160x300.height}
            label="Partner 160x300"
          />
          <SmartlinkPromo variant="pill" text="Exclusive Deals" className="w-[160px] justify-center" />
        </div>
      </section>
    </div>
  );
}
