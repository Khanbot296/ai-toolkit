import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { AnimatedBackground } from './AnimatedBackground';
import { ResponsiveLeaderboardAd } from '../ads/ResponsiveLeaderboardAd';

export function RootLayout() {
  return (
    <div className="min-h-screen font-sans text-[var(--color-ai-primary-text)] flex flex-col relative">
      <AnimatedBackground />
      <div className="relative z-10 flex flex-col flex-1">
        <Header />
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
          <Outlet />

          {/* Bottom Leaderboard Ad (Units: 728x90 desktop / 468x60 tablet / 320x50 mobile) */}
          <section className="mt-12 pt-6 border-t border-[rgba(139,92,246,0.1)]">
            <ResponsiveLeaderboardAd />
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
