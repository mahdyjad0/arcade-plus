import { useEffect, useMemo, useState } from 'react';
import { Heart, Play, SearchX } from 'lucide-react';
import {
  CATEGORIES,
  GAMES_DATA,
  SOURCES,
  type GameCategory,
  type GameItem,
  type GameSource,
} from './data/games';
import { Navbar } from './components/Navbar';
import { GameCard } from './components/GameCard';
import { GamePlayerModal } from './components/GamePlayerModal';
import { AdSlot } from './components/AdSlot';

const FAVORITES_STORAGE_KEY = 'arcade_plus_favorites';

function loadFavoriteIds(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'الكل' | GameCategory>('الكل');
  const [selectedSource, setSelectedSource] = useState<'الكل' | GameSource>('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGame, setActiveGame] = useState<GameItem | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(loadFavoriteIds);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [favoriteIds]);

  const toggleFavorite = (gameId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(gameId)
        ? prev.filter((id) => id !== gameId)
        : [gameId, ...prev]
    );
  };

  const favoriteGames = useMemo(() => {
    const idSet = new Set(favoriteIds);
    return GAMES_DATA.filter((game) => idSet.has(game.id));
  }, [favoriteIds]);

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return GAMES_DATA.filter((game) => {
      const matchesCategory =
        selectedCategory === 'الكل' || game.category === selectedCategory;
      const matchesSource =
        selectedSource === 'الكل' || game.source === selectedSource;
      const matchesSearch =
        query.length === 0 ||
        game.title.toLowerCase().includes(query) ||
        game.category.toLowerCase().includes(query) ||
        game.source.toLowerCase().includes(query) ||
        game.description.toLowerCase().includes(query);
      return matchesCategory && matchesSource && matchesSearch;
    });
  }, [selectedCategory, selectedSource, searchQuery]);

  const featuredGame = GAMES_DATA[0];
  const showSpotlight =
    selectedCategory === 'الكل' &&
    selectedSource === 'الكل' &&
    searchQuery.trim() === '' &&
    Boolean(featuredGame);

  const handleResetHome = () => {
    setSelectedCategory('الكل');
    setSelectedSource('الكل');
    setSearchQuery('');
    setActiveGame(null);
  };

  const handlePlayRandom = () => {
    if (GAMES_DATA.length === 0) return;
    const pool = activeGame
      ? GAMES_DATA.filter((g) => g.id !== activeGame.id)
      : GAMES_DATA;
    const source = pool.length > 0 ? pool : GAMES_DATA;
    const randomGame = source[Math.floor(Math.random() * source.length)];
    setActiveGame(randomGame);
  };

  const relatedGames = useMemo(() => {
    if (!activeGame) return [];
    return GAMES_DATA.filter((g) => g.id !== activeGame.id).slice(0, 3);
  }, [activeGame]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F19] text-slate-100">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResetHome={handleResetHome}
        onPlayRandom={handlePlayRandom}
      />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Featured Spotlight (Single Dominant Visual Anchor) */}
        {showSpotlight && (
          <section
            aria-label="اللعبة المميزة"
            className="mb-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131A2A]"
          >
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:col-span-6">
                <span className="text-xs font-semibold text-[#FF6B2C]">
                  اللعبة المميزة · {featuredGame.category} · {featuredGame.source}
                </span>
                <h1 className="text-balance text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                  {featuredGame.title}
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {featuredGame.description}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveGame(featuredGame)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF6B2C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#FF7E47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#131A2A]"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>العب الآن</span>
                  </button>
                </div>
              </div>

              <div className="relative min-h-[220px] overflow-hidden bg-[#0F1523] lg:col-span-6">
                <img
                  src={featuredGame.thumbnail}
                  alt={featuredGame.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover lg:h-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131A2A]/70 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-[#131A2A]/45" />
              </div>
            </div>
          </section>
        )}

        {/* Dedicated Favorites Section on Home Page */}
        {showSpotlight && (
          <section aria-label="الألعاب المفضلة" className="mb-8">
            <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3">
              <div className="flex items-center gap-2">
                <Heart
                  className="h-4 w-4 fill-rose-500 text-rose-500"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-extrabold text-white sm:text-xl">
                  الألعاب المفضلة
                </h2>
              </div>
              <div className="flex items-center gap-4">
                {favoriteGames.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setFavoriteIds([])}
                    className="text-xs font-semibold text-slate-400 transition-colors hover:text-rose-400"
                  >
                    مسح المفضلة
                  </button>
                )}
                <span className="font-mono-nums text-xs font-medium text-slate-400">
                  {favoriteGames.length}{' '}
                  {favoriteGames.length === 1 ? 'لعبة' : 'ألعاب'}
                </span>
              </div>
            </div>

            {favoriteGames.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {favoriteGames.map((game) => (
                  <GameCard
                    key={`fav-${game.id}`}
                    game={game}
                    isFavorite={true}
                    onSelect={(selected) => setActiveGame(selected)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4 rounded-xl border border-dashed border-white/10 bg-[#111726] px-5 py-4">
                <p className="text-sm text-slate-400">
                  لم تقم بإضافة ألعاب إلى المفضلة بعد. اضغط على زر القلب فوق أي لعبة لحفظها هنا.
                </p>
              </div>
            )}
          </section>
        )}

        {/* Horizontal Category & Source Filter Bar */}
        <section
          aria-label="تصنيفات ومصادر الألعاب"
          className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`h-10 shrink-0 whitespace-nowrap rounded-xl px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B2C] ${
                    isActive
                      ? 'bg-[#FF6B2C] text-white'
                      : 'border border-white/10 bg-[#131A2A] text-slate-300 hover:border-white/20 hover:bg-[#192338] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="تصفية حسب المنصة"
            className="no-scrollbar inline-flex max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-xl border border-white/10 bg-[#131A2A] p-1"
          >
            {SOURCES.map((source) => {
              const active = selectedSource === source;
              return (
                <button
                  key={source}
                  type="button"
                  onClick={() => setSelectedSource(source)}
                  aria-pressed={active}
                  className={`h-8 shrink-0 whitespace-nowrap rounded-lg px-3 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-white/15 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {source === 'الكل' ? 'كل المصادر' : source}
                </button>
              );
            })}
          </div>
        </section>

        {/* Top Home Leaderboard Ad Placement */}
        <AdSlot placement="homeTop" className="mb-8" />

        {/* Games Grid Header */}
        <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3">
          <h2 className="text-lg font-extrabold text-white sm:text-xl">
            {selectedCategory === 'الكل' ? 'جميع الألعاب' : `ألعاب ${selectedCategory}`}
          </h2>
          <span className="font-mono-nums text-xs font-medium text-slate-400">
            {filteredGames.length} {filteredGames.length === 1 ? 'لعبة' : 'ألعاب'}
          </span>
        </div>

        {/* Responsive Games Grid or Empty State */}
        {filteredGames.length > 0 ? (
          <>
            <section
              aria-label="شبكة الألعاب"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {filteredGames.slice(0, 8).map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  isFavorite={favoriteIds.includes(game.id)}
                  onSelect={(selected) => setActiveGame(selected)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </section>

            {filteredGames.length > 8 && (
              <>
                <AdSlot placement="homeMidGrid" className="my-8" />
                <section
                  aria-label="المزيد من الألعاب"
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {filteredGames.slice(8).map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      isFavorite={favoriteIds.includes(game.id)}
                      onSelect={(selected) => setActiveGame(selected)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </section>
              </>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/[0.08] bg-[#131A2A] px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A2336] text-slate-400">
              <SearchX className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">
                لا توجد ألعاب مطابقة حالياً
              </h3>
              <p className="text-sm text-slate-400">
                جرّب تغيير كلمة البحث أو استعرض جميع التصنيفات المتوفرة.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetHome}
              className="rounded-xl bg-[#FF6B2C] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#FF7E47]"
            >
              عرض جميع الألعاب
            </button>
          </div>
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="mt-12 border-t border-white/[0.08] bg-[#090D16]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} أركيد بلس — جميع الألعاب تعمل مباشرة عبر المتصفح.</p>
          <div className="flex flex-wrap items-center gap-4">
            {CATEGORIES.slice(1).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-slate-200 transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Game Player Modal */}
      {activeGame && (
        <GamePlayerModal
          game={activeGame}
          relatedGames={relatedGames}
          isFavorite={favoriteIds.includes(activeGame.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setActiveGame(null)}
          onSelectGame={(nextGame) => setActiveGame(nextGame)}
        />
      )}
    </div>
  );
}
