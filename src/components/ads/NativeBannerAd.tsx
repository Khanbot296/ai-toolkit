import { memo } from 'react';
import { ADSTERRA_CONFIG } from '../../config/adsterraConfig';
import { Sparkles } from 'lucide-react';

interface NativeBannerAdProps {
  className?: string;
  title?: string;
}

export const NativeBannerAd = memo(function NativeBannerAd({
  className = '',
  title = 'Recommended Partner Offers',
}: NativeBannerAdProps) {
  const nativeHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: transparent;
      color: #E2E8F0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 8px;
    }
    #${ADSTERRA_CONFIG.nativeBanner.containerId} {
      width: 100%;
      min-height: 140px;
    }
  </style>
</head>
<body>
  <script async="async" data-cfasync="false" src="${ADSTERRA_CONFIG.nativeBanner.scriptSrc}"></script>
  <div id="${ADSTERRA_CONFIG.nativeBanner.containerId}"></div>
</body>
</html>`;

  return (
    <div
      className={`rounded-3xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.2)] p-4 sm:p-6 my-6 shadow-[0_8px_30px_rgba(0,0,0,0.3)] relative overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between mb-4 border-b border-[rgba(139,92,246,0.15)] pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--color-ai-light-purple)]" />
          <h3 className="text-sm font-semibold text-[var(--color-ai-primary-text)] tracking-tight">
            {title}
          </h3>
        </div>
        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-md bg-[rgba(139,92,246,0.1)] text-[var(--color-ai-dark-purple)] border border-[rgba(139,92,246,0.2)]">
          Sponsored 4:1
        </span>
      </div>

      <div className="w-full min-h-[160px] rounded-2xl overflow-hidden bg-[rgba(10,5,25,0.4)] border border-[rgba(139,92,246,0.1)]">
        <iframe
          srcDoc={nativeHtml}
          className="w-full min-h-[160px] border-0"
          title="Native Banner Recommendations"
          loading="lazy"
          scrolling="no"
        />
      </div>
    </div>
  );
});
