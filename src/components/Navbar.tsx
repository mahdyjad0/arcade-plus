import { Gamepad2, Search, Shuffle, X } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onResetHome: () => void;
  onPlayRandom: () => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  onResetHome,
  onPlayRandom,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0B0F19]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] rounded-lg"
          aria-label="العودة إلى الرئيسية - أركيد بلس"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6B2C] text-white shadow-sm">
            <Gamepad2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
            أركيد بلس
          </span>
        </button>

        {/* Zone 2: Live Search Bar */}
        <div className="relative flex-1 max-w-md">
          <label htmlFor="live-game-search" className="sr-only">
            ابحث عن لعبة بالاسم
          </label>
          <Search
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="live-game-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ابحث عن لعبة بالاسم..."
            className="h-10 w-full rounded-xl border border-white/10 bg-[#131A2A] pr-10 pl-9 text-sm text-slate-100 placeholder:text-slate-400 transition-colors focus:border-[#FF6B2C] focus:bg-[#161F33] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute left-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="مسح البحث"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Zone 3: Single Primary Action */}
        <button
          type="button"
          onClick={onPlayRandom}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF6B2C] px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#FF7E47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] sm:px-4 sm:text-sm"
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">لعبة عشوائية</span>
          <span className="sm:hidden">عشوائي</span>
        </button>
      </div>
    </header>
  );
}
