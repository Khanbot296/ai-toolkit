import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PUBLIC_TOOLS_REGISTRY, PUBLIC_TOOL_CATEGORIES } from '../registry/toolsRegistry';
import { ToolCard } from '../components/ToolCard';
import { Search, Filter, Layers } from 'lucide-react';
import { ResponsiveLeaderboardAd } from '../components/ads/ResponsiveLeaderboardAd';
import { SmartlinkPromo } from '../components/ads/SmartlinkPromo';

export function ToolDirectoryPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || 'ALL';
  const statusFilter = searchParams.get('status') || 'ALL';

  const filteredTools = useMemo(() => {
    return PUBLIC_TOOLS_REGISTRY.filter((tool) => {
      const q = query.trim().toLowerCase();
      const matchesSearch = !q || (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q)
      );
      const matchesCategory = categoryFilter === 'ALL' || tool.category === categoryFilter;
      const matchesStatus = statusFilter === 'ALL' || tool.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [query, categoryFilter, statusFilter]);

  const updateSearchParam = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'ALL' || value === '') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto relative z-10 animate-in fade-in duration-500">
      {/* Top Responsive Leaderboard Ad (728x90 / 468x60 / 320x50) */}
      <ResponsiveLeaderboardAd />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[rgba(139,92,246,0.1)] pb-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[var(--color-ai-soft)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[var(--color-ai-dark-purple)]">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-[var(--color-ai-primary-text)] tracking-tight">AI Tools Directory</h1>
            <p className="text-sm text-[var(--color-ai-muted-text)] mt-1">Browse, search, and filter our collection of {PUBLIC_TOOLS_REGISTRY.length} active utilities.</p>
          </div>
        </div>

        <SmartlinkPromo variant="pill" text="Featured Offers" />
      </div>

      {/* Filters and Search Bar */}
      <div className="space-y-4 glass-panel p-4 sm:p-6 rounded-2xl">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Search Bar */}
          <div className="relative flex-1 group">
            <Search className="w-4 h-4 text-[var(--color-ai-muted-text)] absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-[var(--color-ai-dark-purple)] transition-colors" />
            <input
              type="text"
              value={query}
              onChange={(e) => updateSearchParam('q', e.target.value)}
              placeholder="Search tools, categories, or keywords..."
              className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border border-[rgba(139,92,246,0.2)] bg-[var(--color-ai-deep)] text-[var(--color-ai-primary-text)] focus:outline-hidden focus:border-[var(--color-ai-purple)] focus:ring-1 focus:ring-[var(--color-ai-purple)] transition-all"
            />
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[var(--color-ai-muted-text)] shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => updateSearchParam('status', e.target.value)}
              className="text-sm p-3 rounded-xl border border-[rgba(139,92,246,0.2)] bg-[var(--color-ai-deep)] text-[var(--color-ai-primary-text)] focus:outline-hidden focus:border-[var(--color-ai-purple)] focus:ring-1 focus:ring-[var(--color-ai-purple)] cursor-pointer"
            >
              <option value="ALL">All Available Tools</option>
              <option value="A">AI Powered (Gemini)</option>
              <option value="F">Local Browser Tools</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar text-sm">
          {['ALL', ...PUBLIC_TOOL_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => updateSearchParam('category', cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl font-medium transition-all duration-300 active:scale-95 ${
                categoryFilter === cat
                  ? 'bg-[var(--color-ai-purple)] text-white shadow-[0_0_15px_rgba(139,92,246,0.4)] border border-transparent'
                  : 'bg-[var(--color-ai-deep)] text-[var(--color-ai-muted-text)] border border-[rgba(139,92,246,0.1)] hover:border-[var(--color-ai-purple)] hover:text-[var(--color-ai-primary-text)]'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="text-sm text-[var(--color-ai-dark-purple)] font-medium pb-2">
        Showing {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredTools.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            onSelect={(t) => navigate(`/tool/${t.id}`)}
          />
        ))}
      </div>

      {filteredTools.length === 0 && (
        <div className="p-16 text-center rounded-3xl border border-dashed border-[rgba(139,92,246,0.3)] glass-panel">
          <p className="text-base font-semibold text-[var(--color-ai-primary-text)]">
            No tools found matching your criteria.
          </p>
          <p className="text-sm text-[var(--color-ai-muted-text)] mt-2">
            Try adjusting your search terms or clearing filters.
          </p>
          <button
            type="button"
            onClick={() => setSearchParams(new URLSearchParams())}
            className="ai-btn-secondary mt-6 px-6 py-2.5 rounded-xl text-sm font-medium"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
