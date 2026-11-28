import { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Maximize2, Minimize2, Play, RotateCw, X } from 'lucide-react';
import type { GameItem } from '../data/games';
import { ADS_CONFIG } from '../config/ads';
import { AdSlot } from './AdSlot';

interface GamePlayerModalProps {
  game: GameItem;
  relatedGames: GameItem[];
  isFavorite: boolean;
  onToggleFavorite: (gameId: string) => void;
  onClose: () => void;
  onSelectGame: (game: GameItem) => void;
}

export function GamePlayerModal({
  game,
  relatedGames,
  isFavorite,
  onToggleFavorite,
  onClose,
  onSelectGame,
}: GamePlayerModalProps) {
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(10);
  const [showSlowHint, setShowSlowHint] = useState(false);
  const [preRollLeft, setPreRollLeft] = useState(
    ADS_CONFIG.enablePreRollAd ? ADS_CONFIG.preRollSeconds : 0
  );
  const [preRollDismissed, setPreRollDismissed] = useState(
    !ADS_CONFIG.enablePreRollAd
  );

  useEffect(() => {
    setIsLoading(true);
    setProgress(12);
    setShowSlowHint(false);
    setPreRollLeft(ADS_CONFIG.enablePreRollAd ? ADS_CONFIG.preRollSeconds : 0);
    setPreRollDismissed(!ADS_CONFIG.enablePreRollAd);

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 92) return prev;
        const step = Math.max(1.5, (92 - prev) * 0.14);
        return Math.min(92, Math.round(prev + step));
      });
    }, 180);

    const countdownTimer = ADS_CONFIG.enablePreRollAd
      ? window.setInterval(() => {
          setPreRollLeft((sec) => (sec > 0 ? sec - 1 : 0));
        }, 1000)
      : null;

    const slowTimer = window.setTimeout(() => {
      setShowSlowHint(true);
    }, 6500);

    const maxWaitTimer = window.setTimeout(() => {
      setProgress(100);
      setIsLoading(false);
    }, 15000);

    return () => {
      window.clearInterval(progressTimer);
      if (countdownTimer) window.clearInterval(countdownTimer);
      window.clearTimeout(slowTimer);
      window.clearTimeout(maxWaitTimer);
    };
  }, [game.id, reloadKey]);

  const handleIframeLoad = () => {
    setProgress(100);
    window.setTimeout(() => {
      setIsLoading(false);
    }, 220);
  };

  const resolvedEmbedUrl = useMemo(() => {
    if (game.source === 'GameDistribution') {
      if (game.embedUrl.includes('gd_sdk_referrer_url')) return game.embedUrl;
      const sep = game.embedUrl.includes('?') ? '&' : '?';
      return `${game.embedUrl}${sep}gd_sdk_referrer_url=${encodeURIComponent(
        window.location.href
      )}`;
    }
    if (game.source === 'GamePix' && ADS_CONFIG.gamePixSid) {
      return game.embedUrl.replace(
        /([?&])sid=[^&]*/i,
        `$1sid=${encodeURIComponent(ADS_CONFIG.gamePixSid)}`
      );
    }
    return game.embedUrl;
  }, [game.embedUrl, game.source]);

  const showOverlay = isLoading || !preRollDismissed;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
      }
    };
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  }, [onClose]);

  const toggleFullscreen = async () => {
    const target = playerWrapperRef.current;
    if (!target) return;
    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback if fullscreen API is blocked by host iframe policy
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#070A12]/90 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="active-game-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 rounded-2xl border border-white/10 bg-[#101624] p-4 sm:p-6">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
          <div className="flex flex-col gap-0.5">
            <h2
              id="active-game-title"
              className="text-lg font-extrabold text-white sm:text-xl"
            >
              {game.title}
            </h2>
            <p className="text-xs text-slate-400">
              {game.category} · {game.source}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(game.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
              className={`flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-semibold transition-colors ${
                isFavorite
                  ? 'border-rose-400/40 bg-rose-500/15 text-rose-400 hover:bg-rose-500/25'
                  : 'border-white/10 bg-[#182135] text-slate-200 hover:bg-[#222E47]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {isFavorite ? 'في المفضلة' : 'مفضلة'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-[#182135] px-3 text-xs font-semibold text-slate-200 transition-colors hover:bg-[#222E47]"
              title="إعادة تحميل اللعبة"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">إعادة تشغيل</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#FF6B2C] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#FF7E47]"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  <span>تصغير</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>ملء الشاشة</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#182135] text-slate-300 transition-colors hover:bg-red-500/20 hover:text-white"
              aria-label="إغلاق نافذة اللعبة"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Top Banner Ad Slot (728x90) - Completely clear of game controls */}
        <AdSlot placement="playerTop" />

        {/* Main Game Iframe Container */}
        <div
          ref={playerWrapperRef}
          className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#080C15] aspect-video"
        >
          <iframe
            key={`${game.id}-${reloadKey}`}
            src={resolvedEmbedUrl}
            title={game.title}
            onLoad={handleIframeLoad}
            className={`h-full w-full border-0 transition-opacity duration-200 ${
              showOverlay ? 'opacity-0' : 'opacity-100'
            }`}
            allow="autoplay; fullscreen; gamepad"
            allowFullScreen
          />

          {/* Pre-Roll Ad + Loading Progress Bar Overlay */}
          {showOverlay && (
            <div
              className="absolute inset-0 z-10 flex flex-col items-center justify-center overflow-y-auto bg-[#0B0F19] p-4 text-center sm:p-6"
              aria-live="polite"
            >
              <div className="flex w-full max-w-md flex-col items-center gap-3.5">
                {ADS_CONFIG.enablePreRollAd && !preRollDismissed ? (
                  <AdSlot placement="playerPreroll" />
                ) : (
                  <img
                    src={game.thumbnail}
                    alt={game.title}
                    referrerPolicy="no-referrer"
                    className="h-24 w-32 rounded-xl border border-white/10 object-cover shadow-lg sm:h-28 sm:w-40"
                  />
                )}

                <div className="w-full max-w-sm space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="truncate font-bold text-white">
                      {game.title}
                    </span>
                    <span className="font-mono-nums shrink-0 font-bold text-[#FF6B2C]">
                      {progress}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="تقدم تحميل اللعبة"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                    className="h-2 w-full overflow-hidden rounded-full border border-white/10 bg-[#151D30]"
                  >
                    <div
                      className="h-full rounded-full bg-[#FF6B2C] transition-[width] duration-200 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {ADS_CONFIG.enablePreRollAd && !preRollDismissed && (
                  <button
                    type="button"
                    disabled={preRollLeft > 0}
                    onClick={() => setPreRollDismissed(true)}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-colors ${
                      preRollLeft > 0
                        ? 'cursor-not-allowed border border-white/10 bg-[#151D30] text-slate-400'
                        : 'bg-[#FF6B2C] text-white hover:bg-[#FF7E47]'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>
                      {preRollLeft > 0
                        ? `يمكنك البدء خلال ${preRollLeft} ثوانٍ`
                        : isLoading
                          ? 'تخطي الإعلان وبدء اللعبة'
                          : 'ابدأ اللعب الآن'}
                    </span>
                  </button>
                )}

                {(!ADS_CONFIG.enablePreRollAd || preRollDismissed) && showSlowHint && (
                  <button
                    type="button"
                    onClick={() => setIsLoading(false)}
                    className="mt-1 text-xs font-semibold text-slate-300 underline underline-offset-4 transition-colors hover:text-white"
                  >
                    إظهار نافذة اللعبة الآن
                  </button>
                )}
              </div>
            </div>
          )}

          {isFullscreen && (
            <button
              type="button"
              onClick={toggleFullscreen}
              className="absolute left-4 top-4 z-20 flex items-center gap-1.5 rounded-lg bg-black/75 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm hover:bg-black"
            >
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
              <span>خروج من ملء الشاشة</span>
            </button>
          )}
        </div>

        {/* Bottom Banner Ad Slot (728x90) */}
        <AdSlot placement="playerBottom" />

        {/* How to Play Description */}
        <div className="rounded-xl border border-white/[0.06] bg-[#0D121F] p-4 sm:p-5">
          <h3 className="mb-1.5 text-sm font-bold text-white">طريقة اللعب</h3>
          <p className="text-sm leading-relaxed text-slate-300">
            {game.description}
          </p>
        </div>

        {/* Quick Switch Related Games */}
        {relatedGames.length > 0 && (
          <div className="pt-1">
            <h3 className="mb-2.5 text-xs font-bold text-slate-400">
              جرّب ألعاباً أخرى
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {relatedGames.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectGame(item)}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#141C2E] p-2 text-right transition-colors hover:border-[#FF6B2C]/50 hover:bg-[#192339]"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-12 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-slate-100">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-400">{item.category}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
