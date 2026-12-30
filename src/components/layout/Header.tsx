import { Link, NavLink } from 'react-router-dom';
import { Layers, Bookmark, Search, Menu, X, Lock, TrendingUp, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { SmartlinkPromo } from '../ads/SmartlinkPromo';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { to: '/tools', label: 'AI Tools', icon: <Layers className="w-4 h-4" /> },
    { to: '/categories', label: 'Categories', icon: <Search className="w-4 h-4" /> },
    { to: '/chatgpt-gemini-free-credits', label: 'Free AI Credits', icon: <Sparkles className="w-4 h-4 text-purple-400" /> },
    { to: '/online-earning-in-pakistan', label: 'Earn Online (PK)', icon: <TrendingUp className="w-4 h-4 text-emerald-400" /> },
    { to: '/dashboard', label: 'My Tools', icon: <Bookmark className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-30 glass-panel border-b-0 border-[rgba(139,92,246,0.1)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src="/logo.png"
              alt="AI HUB"
              className="w-8 h-8 object-contain transition-transform group-hover:scale-105"
            />
            <span className="font-bold text-base tracking-tight hidden sm:block text-[var(--color-ai-primary-text)] group-hover:text-[var(--color-ai-primary-text)] transition-colors">
              AI HUB
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 border-l border-[rgba(139,92,246,0.1)] pl-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-[var(--color-ai-light-purple)] bg-[rgba(139,92,246,0.1)] shadow-[0_0_10px_rgba(139,92,246,0.1)]'
                      : 'text-[var(--color-ai-muted-text)] hover:text-[var(--color-ai-primary-text)] hover:bg-[rgba(139,92,246,0.05)]'
                  }`
                }
              >
                {link.icon}
                <span>{link.label}</span>
              </NavLink>
            ))}

            <div className="w-[1px] h-4 bg-[rgba(139,92,246,0.2)] mx-2" />

            <NavLink
              to="/admin"
              title="Admin Panel"
              aria-label="Admin Panel"
              className={({ isActive }) =>
                `p-2 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-[var(--color-ai-purple)] group ${
                  isActive
                    ? 'text-[var(--color-ai-light-purple)] bg-[rgba(139,92,246,0.1)] shadow-[0_0_10px_rgba(139,92,246,0.1)]'
                    : 'text-[var(--color-ai-muted-text)] hover:text-[var(--color-ai-light-purple)] hover:bg-[rgba(139,92,246,0.05)]'
                }`
              }
            >
              <Lock className="w-[18px] h-[18px] group-hover:drop-shadow-[0_0_6px_rgba(139,92,246,0.8)] transition-all" />
            </NavLink>
          </nav>
        </div>

        {/* Right side items: Smartlink button + Mobile hamburger */}
        <div className="flex items-center gap-3">
          {/* Adsterra Smartlink (Unit #4) */}
          <div className="hidden sm:block">
            <SmartlinkPromo variant="pill" text="Trending Deals" />
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-[var(--color-ai-muted-text)] hover:bg-[rgba(139,92,246,0.1)] hover:text-[var(--color-ai-primary-text)] transition-colors focus:outline-hidden focus:ring-2 focus:ring-[var(--color-ai-purple)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[rgba(139,92,246,0.1)] bg-[var(--color-ai-soft)] p-4 space-y-2">
          {/* Mobile Smartlink promo button */}
          <div className="pb-2 mb-2 border-b border-[rgba(139,92,246,0.1)]">
            <SmartlinkPromo variant="banner" />
          </div>

          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--color-ai-light-purple)] bg-[rgba(139,92,246,0.1)]'
                    : 'text-[var(--color-ai-muted-text)] hover:bg-[rgba(139,92,246,0.05)] hover:text-[var(--color-ai-primary-text)]'
                }`
              }
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
          <div className="h-[1px] bg-[rgba(139,92,246,0.1)] my-2 mx-2" />
          <NavLink
            to="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all active:scale-[0.98] ${
                isActive
                  ? 'text-[var(--color-ai-light-purple)] bg-[rgba(139,92,246,0.1)]'
                  : 'text-[var(--color-ai-muted-text)] hover:bg-[rgba(139,92,246,0.05)] hover:text-[var(--color-ai-light-purple)]'
              }`
            }
          >
            <Lock className="w-4 h-4" />
            <span>Admin Panel</span>
          </NavLink>
        </div>
      )}
    </header>
  );
}
