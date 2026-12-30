import { memo } from 'react';

interface AdsterraBannerProps {
  adKey: string;
  width: number;
  height: number;
  className?: string;
  label?: string;
}

export const AdsterraBanner = memo(function AdsterraBanner({
  adKey,
  width,
  height,
  className = '',
  label = 'ADVERTISEMENT',
}: AdsterraBannerProps) {
  const iframeHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      background: transparent;
      overflow: hidden;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  </style>
</head>
<body>
  <script type="text/javascript">
    atOptions = {
      'key' : '${adKey}',
      'format' : 'iframe',
      'height' : ${height},
      'width' : ${width},
      'params' : {}
    };
  </script>
  <script type="text/javascript" src="https://www.highrevenueformat.com/${adKey}/invoke.js"></script>
</body>
</html>`;

  return (
    <div
      className={`relative flex flex-col items-center justify-center p-2 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.15)] shadow-[0_4px_20px_rgba(0,0,0,0.25)] overflow-hidden my-4 ${className}`}
      style={{ minHeight: height + 32 }}
    >
      <div className="w-full flex items-center justify-between px-2 pb-1.5 text-[9px] uppercase tracking-wider text-[var(--color-ai-muted-text)] border-b border-[rgba(139,92,246,0.1)] mb-2 font-mono">
        <span>{label}</span>
        <span className="opacity-60">{width}x{height}</span>
      </div>
      <div
        className="flex items-center justify-center overflow-hidden"
        style={{ width: `${width}px`, height: `${height}px`, maxWidth: '100%' }}
      >
        <iframe
          srcDoc={iframeHtml}
          width={width}
          height={height}
          title={`Adsterra Ad ${width}x${height}`}
          frameBorder="0"
          scrolling="no"
          loading="lazy"
          className="overflow-hidden border-0"
          style={{ width: `${width}px`, height: `${height}px`, border: 'none' }}
        />
      </div>
    </div>
  );
});
