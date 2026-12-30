import { Link } from 'react-router-dom';
import { PUBLIC_TOOL_CATEGORIES, PUBLIC_TOOLS_REGISTRY } from '../registry/toolsRegistry';
import { Folder, ArrowRight } from 'lucide-react';

export function CategoriesDirectoryPage() {
  const getToolCount = (cat: string) => {
    return PUBLIC_TOOLS_REGISTRY.filter(t => t.category === cat).length;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 relative z-10 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 border-b border-[rgba(139,92,246,0.1)] pb-6 mb-6">
        <div className="w-12 h-12 rounded-xl bg-[var(--color-ai-soft)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[var(--color-ai-light-purple)]">
          <Folder className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-ai-primary-text)] tracking-tight">Active Categories</h1>
          <p className="text-sm text-[var(--color-ai-muted-text)] mt-1">Browse our verified active tools by category domain.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {PUBLIC_TOOL_CATEGORIES.map(cat => {
          const count = getToolCount(cat);
          return (
            <Link
              key={cat}
              to={`/category/${encodeURIComponent(cat.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`}
              className="flex flex-col p-6 rounded-2xl glass-panel group hover:-translate-y-1 hover:border-[var(--color-ai-purple)] hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(139,92,246,0.05)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              <div className="relative z-10 flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[var(--color-ai-muted-text)] group-hover:text-[var(--color-ai-dark-purple)] group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300">
                  <Folder className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--color-ai-primary-text)] group-hover:text-[var(--color-ai-dark-purple)] transition-colors">{cat}</h3>
                  <span className="text-xs font-medium text-[var(--color-ai-muted-text)] bg-[rgba(139,92,246,0.1)] px-2 py-0.5 rounded-md mt-1 inline-block border border-[rgba(139,92,246,0.1)]">{count} {count === 1 ? 'Tool' : 'Tools'}</span>
                </div>
              </div>
              <div className="relative z-10 mt-auto pt-4 border-t border-[rgba(139,92,246,0.1)] flex justify-end">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-ai-light-purple)] flex items-center gap-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all duration-300">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
 