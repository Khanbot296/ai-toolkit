import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { storageService, HistoryEntry } from '../services/storageService';
import { PUBLIC_TOOLS_REGISTRY } from '../registry/toolsRegistry';
import { ToolCard } from '../components/ToolCard';
import { Bookmark, Clock, Trash2, ArrowRight } from 'lucide-react';
import type { ToolDefinition } from '../types/tools';

export function DashboardPage() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<ToolDefinition[]>([]);
  const [history, setHistory] = useState<(HistoryEntry & { tool?: ToolDefinition })[]>([]);
  const [activeTab, setActiveTab] = useState<'favorites' | 'history'>('favorites');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const favIds = storageService.getFavorites();
    const favTools = favIds
      .map(id => PUBLIC_TOOLS_REGISTRY.find(t => t.id === id))
      .filter(Boolean) as ToolDefinition[];
    setFavorites(favTools);

    const hist = storageService
      .getHistory()
      .map(entry => ({ ...entry, tool: PUBLIC_TOOLS_REGISTRY.find(t => t.id === entry.toolId) }))
      .filter(entry => Boolean(entry.tool));
    setHistory(hist);
  };

  const clearHistory = () => {
    if (confirm('Are you sure you want to clear your local tool history?')) {
      storageService.clearHistory();
      loadData();
    }
  };

  const deleteHistoryItem = (id: string) => {
    storageService.deleteHistoryEntry(id);
    loadData();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 relative z-10 animate-in fade-in duration-500">
      <div className="flex items-center gap-4">
        <img src="/logo.png" alt="AI HUB Workspace" className="w-12 h-12 object-contain drop-shadow-[0_0_10px_rgba(139,92,246,0.3)]" />
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-ai-primary-text)] tracking-tight">My Workspace</h1>
          <p className="text-sm text-[var(--color-ai-muted-text)] mt-1">Manage your favorite tools and view your recent activity.</p>
        </div>
      </div>

      <div className="flex border-b border-[rgba(139,92,246,0.2)]">
        <button
          className={`px-6 py-4 font-medium text-sm flex items-center gap-2 border-b-2 transition-all duration-300 ${
            activeTab === 'favorites'
              ? 'border-[var(--color-ai-light-purple)] text-[var(--color-ai-dark-purple)] shadow-[0_2px_10px_rgba(139,92,246,0.2)]'
              : 'border-transparent text-[var(--color-ai-muted-text)] hover:text-[var(--color-ai-primary-text)]'
          }`}
          onClick={() => setActiveTab('favorites')}
        >
          <Bookmark className="w-4 h-4" /> Saved Favorites ({favorites.length})
        </button>
        <button
          className={`px-6 py-4 font-medium text-sm flex items-center gap-2 border-b-2 transition-all duration-300 ${
            activeTab === 'history'
              ? 'border-[var(--color-ai-light-purple)] text-[var(--color-ai-dark-purple)] shadow-[0_2px_10px_rgba(139,92,246,0.2)]'
              : 'border-transparent text-[var(--color-ai-muted-text)] hover:text-[var(--color-ai-primary-text)]'
          }`}
          onClick={() => setActiveTab('history')}
        >
          <Clock className="w-4 h-4" /> Recent History
        </button>
      </div>

      {activeTab === 'favorites' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {favorites.map(tool => (
                <ToolCard key={tool.id} tool={tool} onSelect={() => navigate(`/tool/${tool.id}`)} />
              ))}
            </div>
          ) : (
            <div className="p-16 text-center rounded-3xl border border-dashed border-[rgba(139,92,246,0.3)] glass-panel">
              <div className="w-16 h-16 mx-auto rounded-full bg-[rgba(139,92,246,0.1)] flex items-center justify-center mb-4">
                <Bookmark className="w-8 h-8 text-[var(--color-ai-dark-purple)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-ai-primary-text)]">No favorites yet</h3>
              <p className="text-sm text-[var(--color-ai-muted-text)] mt-2 max-w-sm mx-auto leading-relaxed">
                Save your frequently used tools by clicking the bookmark icon on any tool page.
              </p>
              <Link to="/tools" className="ai-btn-primary mt-8 inline-flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold">
                Browse Tools <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
          {history.length > 0 ? (
            <div className="glass-panel rounded-3xl overflow-hidden border border-[rgba(139,92,246,0.2)]">
              <div className="flex items-center justify-between p-6 border-b border-[#5B3B91] bg-[#180F2E]">
                <h3 className="font-semibold text-[#A78BFA]">Local Activity Log</h3>
                <button
                  onClick={clearHistory}
                  className="text-xs font-medium text-red-400 hover:text-red-300 px-3 py-1.5 rounded-lg hover:bg-red-900/30 transition-colors border border-transparent hover:border-red-900/50"
                >
                  Clear History
                </button>
              </div>
              <div className="divide-y divide-[#3D276A]">
                {history.map((entry) => (
                  <div key={entry.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#21163D] hover:bg-[#2A1A4A] border-b border-[#3D276A] transition-colors group">
                    <div>
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="text-sm font-semibold text-white group-hover:text-[#A78BFA] transition-colors">
                          {entry.tool?.name || 'Unknown Tool'}
                        </span>
                        <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-[rgba(139,92,246,0.1)] text-[var(--color-ai-dark-purple)] border border-[rgba(139,92,246,0.2)]">
                          {entry.operation}
                        </span>
                      </div>
                      <p className="text-xs text-[#BEB3D1]">
                        {new Date(entry.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {entry.tool && (
                        <Link
                          to={`/tool/${entry.tool.id}`}
                          className="bg-[#3D276A] hover:bg-[#5B3B91] text-[#D8D0E8] hover:text-white px-5 py-2 rounded-xl text-xs font-semibold transition-colors"
                        >
                          Launch
                        </Link>
                      )}
                      <button
                        onClick={() => deleteHistoryItem(entry.id)}
                        className="p-2 rounded-xl text-[var(--color-ai-muted-text)] hover:text-red-400 hover:bg-red-900/20 transition-colors"
                        title="Delete log entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-16 text-center rounded-3xl border border-dashed border-[rgba(139,92,246,0.3)] glass-panel">
              <div className="w-16 h-16 mx-auto rounded-full bg-[rgba(139,92,246,0.1)] flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-[var(--color-ai-dark-purple)]" />
              </div>
              <h3 className="text-lg font-bold text-[var(--color-ai-primary-text)]">No recent activity</h3>
              <p className="text-sm text-[var(--color-ai-muted-text)] mt-2 max-w-sm mx-auto">
                Tools you use will appear here. History is stored locally in your browser for privacy.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
 