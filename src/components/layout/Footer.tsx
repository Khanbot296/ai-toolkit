import { Link } from 'react-router-dom';
import { SmartlinkPromo } from '../ads/SmartlinkPromo';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-[rgba(139,92,246,0.1)] bg-[var(--color-ai-lavender)] py-10 text-sm text-[var(--color-ai-muted-text)] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4 group">
              <img src="/logo.png" alt="AI HUB" className="w-8 h-8 object-contain" />
              <span className="font-bold text-sm text-[var(--color-ai-primary-text)] tracking-tight">
                AI HUB
              </span>
            </div>
            <p className="text-xs text-[var(--color-ai-muted-text)] mb-4">
              A premium suite of verified server-side AI utilities, guides, and privacy-first local tools.
            </p>
            <div>
              <SmartlinkPromo variant="pill" text="Sponsored Offers" />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[var(--color-ai-primary-text)] mb-3">Platform & Guides</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/tools" className="hover:text-[var(--color-ai-light-purple)] transition-colors">All AI Tools</Link></li>
              <li><Link to="/categories" className="hover:text-[var(--color-ai-light-purple)] transition-colors">Categories</Link></li>
              <li><Link to="/chatgpt-gemini-free-credits" className="text-purple-400 font-semibold hover:text-purple-300 transition-colors">ChatGPT & Gemini Free Credits</Link></li>
              <li><Link to="/online-earning-in-pakistan" className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">Online Earnings in Pakistan (Guide)</Link></li>
              <li><Link to="/dashboard" className="hover:text-[var(--color-ai-light-purple)] transition-colors">My Tools Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[var(--color-ai-primary-text)] mb-3">Top Categories</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/category/writing-content" className="hover:text-[var(--color-ai-light-purple)] transition-colors">Writing & Content</Link></li>
              <li><Link to="/category/seo-marketing" className="hover:text-[var(--color-ai-light-purple)] transition-colors">SEO & Marketing</Link></li>
              <li><Link to="/category/coding" className="hover:text-[var(--color-ai-light-purple)] transition-colors">Coding</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[var(--color-ai-primary-text)] mb-3">Legal & Partners</h3>
            <ul className="space-y-2 text-xs">
              <li><span className="cursor-not-allowed hover:text-[var(--color-ai-primary-text)] transition-colors">Privacy Policy</span></li>
              <li><span className="cursor-not-allowed hover:text-[var(--color-ai-primary-text)] transition-colors">Terms of Service</span></li>
              <li><span className="cursor-not-allowed hover:text-[var(--color-ai-primary-text)] transition-colors">Contact</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[rgba(139,92,246,0.1)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} AI HUB. All rights reserved.</p>
          <div className="flex items-center gap-3 text-[var(--color-ai-purple)]">
            <span className="text-[var(--color-ai-muted-text)]">Powered by Gemini</span>
            <span>&bull;</span>
            <span className="text-[var(--color-ai-muted-text)]">Server-Side Isolation</span>
            <span>&bull;</span>
            <span className="text-[var(--color-ai-muted-text)]">Adsterra Monetized</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
