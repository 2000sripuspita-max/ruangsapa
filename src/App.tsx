import React, { useCallback, useEffect, useState } from 'react';
import {
  Archive,
  BellRing,
  Coffee,
  Hand,
  Layers,
  MessageSquareText,
  Music2,
} from 'lucide-react';
import { AppreciationHug } from './components/AppreciationHug';
import { CompanionModes } from './components/CompanionModes';
import { CurhatRoom } from './components/CurhatRoom';
import { DeepTalkDeck } from './components/DeepTalkDeck';
import { MemoryCapsule } from './components/MemoryCapsule';
import { MotivationBox } from './components/MotivationBox';
import { MusicFavorites } from './components/MusicFavorites';
import { TwinMascot } from './components/TwinMascot';
import { WelcomeDoor } from './components/WelcomeDoor';
import { AVATAR_CLICK_QUOTES, WARM_HUG_REACTIONS } from './data/companionData';
import {
  CompanionModeId,
  CurhatEntry,
  FavoriteSong,
  FeatureTabId,
  NostalgiaEntry,
  ReminderMessage,
  TwinExpression,
  WishlistEntry,
} from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

const FEATURE_TABS: {
  id: FeatureTabId;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'curhat', shortLabel: 'Curhat', icon: MessageSquareText },
  { id: 'deeptalk', shortLabel: 'Deep Talk', icon: Layers },
  { id: 'nostalgia', shortLabel: 'Wishlist', icon: Archive },
  { id: 'apresiasi', shortLabel: 'Tos & Peluk', icon: Hand },
  { id: 'temenin', shortLabel: 'Temenin', icon: Coffee },
  { id: 'musik', shortLabel: 'Musik', icon: Music2 },
  { id: 'pengingat', shortLabel: 'Pengingat', icon: BellRing },
];

export default function App() {
  const [entered, setEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<FeatureTabId>('curhat');
  const [companionMode, setCompanionMode] = useState<CompanionModeId>('nugas');

  const [twinExpression, setTwinExpression] = useState<TwinExpression>('happy');
  const [twinDialogue, setTwinDialogue] = useState<string>(
    'Yeay dimaafin! Selamat datang di RuangSapa. Pilih menu mana aja yang pengen kamu buka duluan!'
  );
  const [quoteCursor, setQuoteCursor] = useState(0);

  // Persisted LocalStorage States
  const [curhatEntries, setCurhatEntries] = useState<CurhatEntry[]>(() =>
    readStorage<CurhatEntry[]>('ruangsapa_curhat_v1', [])
  );
  const [deepTalkNotes, setDeepTalkNotes] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>('ruangsapa_deeptalk_v1', {})
  );
  const [nostalgiaMemories, setNostalgiaMemories] = useState<NostalgiaEntry[]>(() =>
    readStorage<NostalgiaEntry[]>('ruangsapa_nostalgia_v1', [])
  );
  const [wishes, setWishes] = useState<WishlistEntry[]>(() =>
    readStorage<WishlistEntry[]>('ruangsapa_wishlist_v1', [])
  );
  const [tosCount, setTosCount] = useState<number>(() =>
    readStorage<number>('ruangsapa_tos_v1', 0)
  );
  const [drinkCount, setDrinkCount] = useState<number>(() =>
    readStorage<number>('ruangsapa_drink_v1', 0)
  );
  const [hugCount, setHugCount] = useState<number>(() =>
    readStorage<number>('ruangsapa_hug_v1', 0)
  );
  const [favoriteSongs, setFavoriteSongs] = useState<FavoriteSong[]>(() =>
    readStorage<FavoriteSong[]>('ruangsapa_music_v1', [])
  );
  const [favoriteReminderIds, setFavoriteReminderIds] = useState<string[]>(() =>
    readStorage<string[]>('ruangsapa_reminders_v1', [])
  );
  const [checkedReminderIds, setCheckedReminderIds] = useState<string[]>(() =>
    readStorage<string[]>('ruangsapa_checked_reminders_v1', [])
  );
  const [customReminders, setCustomReminders] = useState<ReminderMessage[]>(() =>
    readStorage<ReminderMessage[]>('ruangsapa_custom_reminders_v1', [])
  );

  useEffect(() => {
    writeStorage('ruangsapa_curhat_v1', curhatEntries);
  }, [curhatEntries]);

  useEffect(() => {
    writeStorage('ruangsapa_deeptalk_v1', deepTalkNotes);
  }, [deepTalkNotes]);

  useEffect(() => {
    writeStorage('ruangsapa_nostalgia_v1', nostalgiaMemories);
  }, [nostalgiaMemories]);

  useEffect(() => {
    writeStorage('ruangsapa_wishlist_v1', wishes);
  }, [wishes]);

  useEffect(() => {
    writeStorage('ruangsapa_tos_v1', tosCount);
  }, [tosCount]);

  useEffect(() => {
    writeStorage('ruangsapa_drink_v1', drinkCount);
  }, [drinkCount]);

  useEffect(() => {
    writeStorage('ruangsapa_hug_v1', hugCount);
  }, [hugCount]);

  useEffect(() => {
    writeStorage('ruangsapa_music_v1', favoriteSongs);
  }, [favoriteSongs]);

  useEffect(() => {
    writeStorage('ruangsapa_reminders_v1', favoriteReminderIds);
  }, [favoriteReminderIds]);

  useEffect(() => {
    writeStorage('ruangsapa_checked_reminders_v1', checkedReminderIds);
  }, [checkedReminderIds]);

  useEffect(() => {
    writeStorage('ruangsapa_custom_reminders_v1', customReminders);
  }, [customReminders]);

  const handleTwinReact = useCallback((expression: TwinExpression, message: string) => {
    setTwinExpression(expression);
    setTwinDialogue(message);
  }, []);

  const handleMascotClick = () => {
    const nextQuote = AVATAR_CLICK_QUOTES[quoteCursor % AVATAR_CLICK_QUOTES.length];
    setQuoteCursor((c) => c + 1);
    setTwinExpression(quoteCursor % 2 === 0 ? 'playful' : 'happy');
    setTwinDialogue(nextQuote);
  };

  const handleTabSelect = (tabId: FeatureTabId) => {
    setActiveTab(tabId);
    if (tabId === 'temenin') {
      if (companionMode === 'nugas') setTwinExpression('focus');
      if (companionMode === 'gabut') setTwinExpression('playful');
      if (companionMode === 'butuh-teman') setTwinExpression('cozy-night');
      if (companionMode === 'peluk-hangat') setTwinExpression('hug');
    } else if (tabId === 'apresiasi') {
      setTwinExpression('tos');
    } else if (tabId === 'curhat') {
      setTwinExpression('idle');
    } else {
      setTwinExpression('happy');
    }
  };

  if (!entered) {
    return (
      <WelcomeDoor
        onEnter={() => {
          setEntered(true);
          setTwinExpression('happy');
        }}
      />
    );
  }

  const modeLabel =
    companionMode === 'nugas'
      ? 'Mode Nugas'
      : companionMode === 'gabut'
      ? 'Mode Gabut'
      : companionMode === 'peluk-hangat'
      ? 'Mode Peluk Hangat'
      : 'Mode Butuh Teman';

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2E2622]">
      {/* Sticky Top Bar (3-Zone Contract) */}
      <header className="sticky top-0 z-30 h-14 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setEntered(false)}
            className="font-display text-lg font-semibold tracking-tight text-[#2E2622] hover:text-[#D96B6B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            RuangSapa
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5C4F48]">
            <button
              type="button"
              onClick={() => handleTabSelect('curhat')}
              className={`hover:text-[#2E2622] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'curhat' ? 'text-[#2E2622] underline underline-offset-4 decoration-[#D96B6B]' : ''
              }`}
            >
              Curhat
            </button>
            <button
              type="button"
              onClick={() => handleTabSelect('deeptalk')}
              className={`hover:text-[#2E2622] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'deeptalk' ? 'text-[#2E2622] underline underline-offset-4 decoration-[#D96B6B]' : ''
              }`}
            >
              Deep Talk
            </button>
            <button
              type="button"
              onClick={() => handleTabSelect('temenin')}
              className={`hover:text-[#2E2622] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'temenin' ? 'text-[#2E2622] underline underline-offset-4 decoration-[#D96B6B]' : ''
              }`}
            >
              Temenin
            </button>
            <button
              type="button"
              onClick={() => handleTabSelect('musik')}
              className={`hover:text-[#2E2622] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'musik' ? 'text-[#2E2622] underline underline-offset-4 decoration-[#D96B6B]' : ''
              }`}
            >
              Musik
            </button>
            <button
              type="button"
              onClick={() => handleTabSelect('apresiasi')}
              className={`hover:text-[#2E2622] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'apresiasi' ? 'text-[#2E2622] underline underline-offset-4 decoration-[#D96B6B]' : ''
              }`}
            >
              Tos &amp; Peluk
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleTabSelect('pengingat')}
              className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Kotak Pengingat
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Workspace */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Avatar Stage */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20">
            <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-3xl p-5 sm:p-6 flex flex-col items-center text-center space-y-4">
              <div className="w-full flex items-center justify-between text-xs text-[#8A7B73]">
                <span>RuangSapa · Versi Virtualku</span>
                <span>{activeTab === 'temenin' ? modeLabel : 'Siap Nongkrong'}</span>
              </div>

              <TwinMascot
                expression={twinExpression}
                size="md"
                onClick={handleMascotClick}
                interactiveHint="Klik avatar untuk memunculkan pengingat receh"
              />

              {/* Speech Bubble */}
              <div className="w-full bg-[#FAF6F0] border border-[#EFE7DB] rounded-2xl p-4 text-left">
                <p className="text-sm sm:text-[15px] text-[#2E2622] leading-relaxed">
                  &ldquo;{twinDialogue}&rdquo;
                </p>
              </div>

              <div className="w-full grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setTosCount((c) => c + 1);
                    handleTwinReact(
                      'tos',
                      'PLAK! Tos virtual dulu ✋ Makasih udah jadi sahabat yang asik!'
                    );
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#F2EBE1] hover:bg-[#E7DDD0] text-xs sm:text-sm font-medium text-[#2E2622] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Tos Virtual ✋
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = hugCount % WARM_HUG_REACTIONS.length;
                    setHugCount((c) => c + 1);
                    handleTwinReact('hug', WARM_HUG_REACTIONS[nextIdx]);
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#F9EAE6] hover:bg-[#F4DDD7] text-xs sm:text-sm font-medium text-[#B55252] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Peluk Hangat 🫂
                </button>
              </div>

              <p className="text-xs text-[#8A7B73]">
                Klik karakter di atas buat pengingat random!
              </p>
            </div>
          </aside>

          {/* Right Column: 7 Interactive Spaces */}
          <div className="lg:col-span-8 space-y-6">
            <nav
              aria-label="Menu Utama"
              className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 bg-[#F2EBE1] p-1.5 rounded-2xl"
            >
              {FEATURE_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabSelect(tab.id)}
                    className={`min-h-[48px] px-2 py-2 rounded-xl flex flex-col items-center justify-center gap-1 text-center transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FFFDF9] text-[#2E2622] shadow-xs'
                        : 'text-[#6B5E57] hover:text-[#2E2622]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        active ? 'text-[#D96B6B]' : 'text-[#786A62]'
                      }`}
                    />
                    <span className="text-[11px] font-medium leading-tight whitespace-nowrap truncate max-w-full">
                      {tab.shortLabel}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div>
              {activeTab === 'curhat' && (
                <CurhatRoom
                  entries={curhatEntries}
                  onAddEntry={(entry) => setCurhatEntries((prev) => [entry, ...prev])}
                  onDeleteEntry={(id) =>
                    setCurhatEntries((prev) => prev.filter((e) => e.id !== id))
                  }
                  onTwinReact={handleTwinReact}
                />
              )}

              {activeTab === 'deeptalk' && (
                <DeepTalkDeck
                  notes={deepTalkNotes}
                  onSaveNote={(cardId, note) =>
                    setDeepTalkNotes((prev) => ({ ...prev, [cardId]: note }))
                  }
                  onTwinReact={handleTwinReact}
                />
              )}

              {activeTab === 'nostalgia' && (
                <MemoryCapsule
                  memories={nostalgiaMemories}
                  onAddMemory={(mem) => setNostalgiaMemories((prev) => [mem, ...prev])}
                  onDeleteMemory={(id) =>
                    setNostalgiaMemories((prev) => prev.filter((m) => m.id !== id))
                  }
                  wishes={wishes}
                  onAddWish={(w) => setWishes((prev) => [w, ...prev])}
                  onDeleteWish={(id) =>
                    setWishes((prev) => prev.filter((w) => w.id !== id))
                  }
                  onTwinReact={handleTwinReact}
                />
              )}

              {activeTab === 'apresiasi' && (
                <AppreciationHug
                  tosCount={tosCount}
                  drinkCount={drinkCount}
                  hugCount={hugCount}
                  onSendTos={() => setTosCount((c) => c + 1)}
                  onSendDrink={() => setDrinkCount((c) => c + 1)}
                  onSendWarmHug={() => setHugCount((c) => c + 1)}
                  onTwinReact={handleTwinReact}
                />
              )}

              {activeTab === 'temenin' && (
                <CompanionModes
                  activeMode={companionMode}
                  onChangeMode={setCompanionMode}
                  onTwinReact={handleTwinReact}
                  onSendWarmHug={() => setHugCount((c) => c + 1)}
                />
              )}

              {activeTab === 'musik' && (
                <MusicFavorites
                  songs={favoriteSongs}
                  onAddSong={(song) => setFavoriteSongs((prev) => [song, ...prev])}
                  onDeleteSong={(id) =>
                    setFavoriteSongs((prev) => prev.filter((s) => s.id !== id))
                  }
                  onTwinReact={handleTwinReact}
                />
              )}

              {activeTab === 'pengingat' && (
                <MotivationBox
                  favoriteIds={favoriteReminderIds}
                  checkedIds={checkedReminderIds}
                  customReminders={customReminders}
                  onToggleFavorite={(id) =>
                    setFavoriteReminderIds((prev) =>
                      prev.includes(id)
                        ? prev.filter((item) => item !== id)
                        : [id, ...prev]
                    )
                  }
                  onToggleChecked={(id) =>
                    setCheckedReminderIds((prev) =>
                      prev.includes(id)
                        ? prev.filter((item) => item !== id)
                        : [...prev, id]
                    )
                  }
                  onAddCustomReminder={(rem) =>
                    setCustomReminders((prev) => [rem, ...prev])
                  }
                  onDeleteCustomReminder={(id) =>
                    setCustomReminders((prev) => prev.filter((r) => r.id !== id))
                  }
                  onTwinReact={handleTwinReact}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-8 border-t border-[#E6DDD0] mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8A7B73]">
        <div className="flex flex-col items-center sm:items-start gap-0.5">
          <div className="flex flex-col items-center sm:items-start">
            <span className="font-display text-sm font-semibold text-[#2E2622]">RuangSapa</span>
            <span className="text-[11px] text-[#8A7B73]">by usi</span>
          </div>
          <span className="mt-1">Semua catatan &amp; lagu tersimpan aman di perangkatmu sendiri</span>
        </div>
        <button
          type="button"
          onClick={() => setEntered(false)}
          className="text-[#5C4F48] hover:text-[#2E2622] underline underline-offset-4 cursor-pointer min-h-[36px] px-2"
        >
          Balik ke Halaman Pembuka
        </button>
      </footer>
    </div>
  );
}
