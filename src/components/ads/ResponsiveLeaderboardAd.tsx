import { memo } from 'react';
import { ADSTERRA_CONFIG } from '../../config/adsterraConfig';
import { AdsterraBanner } from './AdsterraBanner';

interface ResponsiveLeaderboardAdProps {
  className?: string;
}

export const ResponsiveLeaderboardAd = memo(function ResponsiveLeaderboardAd({
  className = '',
}: ResponsiveLeaderboardAdProps) {
  return (
    <div className={`w-full flex flex-col items-center justify-center my-6 ${className}`}>
      {/* 728x90 on Desktop (md: screens and above) */}
      <div className="hidden md:flex justify-center w-full">
        <AdsterraBanner
          adKey={ADSTERRA_CONFIG.banner728x90.key}
          width={ADSTERRA_CONFIG.banner728x90.width}
          height={ADSTERRA_CONFIG.banner728x90.height}
          label="Leaderboard Sponsor"
        />
      </div>

      {/* 468x60 on Medium/Tablet screens */}
      <div className="hidden sm:flex md:hidden justify-center w-full">
        <AdsterraBanner
          adKey={ADSTERRA_CONFIG.banner468x60.key}
          width={ADSTERRA_CONFIG.banner468x60.width}
          height={ADSTERRA_CONFIG.banner468x60.height}
          label="Tablet Sponsor"
        />
      </div>

      {/* 320x50 on Mobile screens */}
      <div className="flex sm:hidden justify-center w-full">
        <AdsterraBanner
          adKey={ADSTERRA_CONFIG.banner320x50.key}
          width={ADSTERRA_CONFIG.banner320x50.width}
          height={ADSTERRA_CONFIG.banner320x50.height}
          label="Mobile Sponsor"
        />
      </div>
    </div>
  );
});
