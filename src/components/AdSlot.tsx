import { useEffect, useRef } from 'react';
import { ADS_CONFIG, type AdPlacementKey } from '../config/ads';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  placement: AdPlacementKey;
  className?: string;
}

let adsenseScriptInjected = false;

function ensureAdsenseScript(clientId: string) {
  if (adsenseScriptInjected || !clientId) return;
  const existing = document.querySelector(
    'script[data-arcade-adsense="true"]'
  );
  if (existing) {
    adsenseScriptInjected = true;
    return;
  }
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.dataset.arcadeAdsense = 'true';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    clientId
  )}`;
  document.head.appendChild(script);
  adsenseScriptInjected = true;
}

export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const config = ADS_CONFIG.placements[placement];
  const customContainerRef = useRef<HTMLDivElement | null>(null);
  const isRectangle = placement === 'playerPreroll';

  const useAdsense =
    ADS_CONFIG.provider === 'adsense' &&
    Boolean(ADS_CONFIG.adsenseClientId) &&
    Boolean(config.adsenseSlotId);

  const useCustom =
    ADS_CONFIG.provider === 'custom' && Boolean(config.customHtml.trim());

  useEffect(() => {
    if (!useAdsense) return;
    ensureAdsenseScript(ADS_CONFIG.adsenseClientId);
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore if AdSense script is blocked by adblocker
    }
  }, [useAdsense, placement]);

  useEffect(() => {
    const container = customContainerRef.current;
    if (!useCustom || !container) return;
    container.innerHTML = '';
    const fragment = document.createRange().createContextualFragment(
      config.customHtml
    );
    container.appendChild(fragment);
    return () => {
      container.innerHTML = '';
    };
  }, [useCustom, config.customHtml]);

  const sizeClasses = isRectangle
    ? 'h-[250px] w-[300px] max-w-full'
    : 'min-h-[64px] w-full max-w-[728px] sm:h-[90px]';

  if (useAdsense) {
    return (
      <aside
        aria-label={config.label}
        className={`mx-auto flex items-center justify-center overflow-hidden rounded-xl bg-[#0B0F19] ${sizeClasses} ${className}`}
      >
        <ins
          className="adsbygoogle block h-full w-full"
          style={{ display: 'block' }}
          data-ad-client={ADS_CONFIG.adsenseClientId}
          data-ad-slot={config.adsenseSlotId}
          data-ad-format={isRectangle ? 'rectangle' : 'auto'}
          data-full-width-responsive={isRectangle ? 'false' : 'true'}
        />
      </aside>
    );
  }

  if (useCustom) {
    return (
      <aside
        aria-label={config.label}
        className={`mx-auto flex items-center justify-center overflow-hidden rounded-xl bg-[#0B0F19] ${sizeClasses} ${className}`}
      >
        <div
          ref={customContainerRef}
          className="flex h-full w-full items-center justify-center"
        />
      </aside>
    );
  }

  return (
    <aside
      aria-label={config.label}
      className={`mx-auto flex items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#0B0F19] px-4 py-2 text-center ${sizeClasses} ${className}`}
    >
      <div className="flex flex-col items-center gap-0.5">
        <span className="text-[11px] font-semibold text-slate-400">
          {config.label}
        </span>
        <span className="font-mono-nums text-[11px] text-slate-500">
          {config.sizeLabel} · AdSense / Adsterra
        </span>
      </div>
    </aside>
  );
}
