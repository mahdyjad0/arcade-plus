import { useState } from 'react';
import { Gamepad2, Heart, Play } from 'lucide-react';
import type { GameItem } from '../data/games';

interface GameCardProps {
  game: GameItem;
  isFavorite: boolean;
  onSelect: (game: GameItem) => void;
  onToggleFavorite: (gameId: string) => void;
}

export function GameCard({
  game,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: GameCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#131A2A] text-right transition-transform duration-200 hover:-translate-y-1 hover:border-white/20">
      {/* Favorite Heart Toggle Button (sibling to card trigger, never nested) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(game.id);
        }}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `إزالة ${game.title} من المفضلة`
            : `إضافة ${game.title} إلى المفضلة`
        }
        title={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
        className={`absolute left-2.5 top-2.5 z-10 flex h-10 w-10 items-center justify-center rounded-xl border backdrop-blur-sm transition-all duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] ${
          isFavorite
            ? 'border-rose-400/40 bg-[#0B0F19]/85 text-rose-500'
            : 'border-white/15 bg-[#0B0F19]/75 text-slate-300 hover:border-white/30 hover:text-white'
        }`}
      >
        <Heart
          className={`h-4 w-4 transition-transform duration-150 ${
            isFavorite ? 'scale-110 fill-current' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Main Clickable Card Trigger */}
      <button
        type="button"
        onClick={() => onSelect(game)}
        className="flex flex-1 flex-col text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF6B2C]"
      >
        {/* 4:3 Cover Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1523]">
          {!imgError ? (
            <img
              src={game.thumbnail}
              alt={game.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#162038] to-[#0B0F19] p-4 text-slate-400">
              <Gamepad2 className="h-9 w-9 text-[#FF6B2C]" aria-hidden="true" />
              <span className="text-sm font-bold text-slate-200">
                {game.title}
              </span>
            </div>
          )}

          {/* Subtle Hover Scrim & Play Affordance */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6B2C] text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
              <Play
                className="h-5 w-5 fill-current -mr-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>

        {/* Card Text Info (Zero-Pill Discipline: unboxed clean typography) */}
        <div className="flex w-full flex-1 flex-col justify-between gap-1.5 p-4">
          <h3 className="line-clamp-1 text-base font-bold text-slate-100 transition-colors group-hover:text-[#FF6B2C]">
            {game.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{game.category}</span>
            <span aria-hidden="true">·</span>
            <span>{game.source}</span>
          </div>
        </div>
      </button>
    </article>
  );
}
