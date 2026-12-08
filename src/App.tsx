import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Archive,
  BellRing,
  Coffee,
  Hand,
  Layers,
  MessageCircleHeart,
  MessageSquareText,
  Music2,
} from 'lucide-react';
import { AppreciationHug } from './components/AppreciationHug';
import { CompanionModes } from './components/CompanionModes';
import { CurhatRoom } from './components/CurhatRoom';
import { DeepTalkDeck } from './components/DeepTalkDeck';
import { InboxTab } from './components/InboxTab';
import { MemoryCapsule } from './components/MemoryCapsule';
import { MotivationBox } from './components/MotivationBox';
import { MusicFavorites } from './components/MusicFavorites';
import { OwnerDashboard } from './components/OwnerDashboard';
import { OwnerPinModal } from './components/OwnerPinModal';
import { RoomEntry } from './components/RoomEntry';
import { TwinMascot } from './components/TwinMascot';
import { WelcomeDoor } from './components/WelcomeDoor';
import { AVATAR_CLICK_QUOTES, WARM_HUG_REACTIONS } from './data/companionData';
import { isSupabaseConfigured, supabase, TABLE_INTERAKSI } from './lib/supabaseClient';
import {
  CompanionModeId,
  CurhatEntry,
  FavoriteSong,
  FeatureTabId,
  FriendSession,
  InteraksiRow,
  InteraksiTopik,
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

function removeStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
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
  { id: 'obrolan', shortLabel: 'Obrolan', icon: MessageCircleHeart },
  { id: 'apresiasi', shortLabel: 'Tos & Peluk', icon: Hand },
  { id: 'temenin', shortLabel: 'Temenin', icon: Coffee },
  { id: 'musik', shortLabel: 'Musik', icon: Music2 },
  { id: 'pengingat', shortLabel: 'Pengingat', icon: BellRing },
];

export default function App() {
  const [entered, setEntered] = useState(false);
  const [friendSession, setFriendSession] = useState<FriendSession | null>(() =>
    readStorage<FriendSession | null>('ruangsapa_friend_session_v1', null)
  );
  const [isSwitchingRoom, setIsSwitchingRoom] = useState(false);

  // Secret Owner Mode state (kept strictly in React memory, never persisted)
  const [showPinModal, setShowPinModal] = useState(false);
  const [isOwnerMode, setIsOwnerMode] = useState(false);
  const tapCountRef = useRef(0);
  const lastTapRef = useRef(0);

  const [activeTab, setActiveTab] = useState<FeatureTabId>('curhat');
  const [companionMode, setCompanionMode] = useState<CompanionModeId>('nugas');

  const [twinExpression, setTwinExpression] = useState<TwinExpression>('happy');
  const [twinDialogue, setTwinDialogue] = useState<string>(
    'Yeay dimaafin! Selamat datang di RuangSapa. Pilih menu mana aja yang pengen kamu buka duluan!'
  );
  const [quoteCursor, setQuoteCursor] = useState(0);

  // Supabase two-way rows state
  const [friendRows, setFriendRows] = useState<InteraksiRow[]>([]);
  const [isLoadingFriendRows, setIsLoadingFriendRows] = useState(false);
  const [friendSyncError, setFriendSyncError] = useState<string | null>(null);

  const [ownerRows, setOwnerRows] = useState<InteraksiRow[]>([]);
  const [isLoadingOwnerRows, setIsLoadingOwnerRows] = useState(false);
  const [ownerSyncError, setOwnerSyncError] = useState<string | null>(null);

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

  // Secret 5-tap handler for Mode Pemilik
  const handleSecretBrandTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTapRef.current > 1800) {
      tapCountRef.current = 1;
    } else {
      tapCountRef.current += 1;
    }
    lastTapRef.current = now;

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      setShowPinModal(true);
    }
  }, []);

  // Fetch Friend Rows
  const fetchFriendRows = useCallback(async (code: string) => {
    if (!supabase || !isSupabaseConfigured) {
      setFriendSyncError(
        'Koneksi Supabase belum dikonfigurasi (VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY). Catatanmu tetap tersimpan lokal di browser ini.'
      );
      return;
    }

    setIsLoadingFriendRows(true);
    setFriendSyncError(null);
    const { data, error } = await supabase
      .from(TABLE_INTERAKSI)
      .select('*')
      .eq('room_code', code)
      .order('created_at', { ascending: false });

    setIsLoadingFriendRows(false);

    if (error) {
      setFriendSyncError(`Gagal memuat obrolan dari Supabase: ${error.message}`);
      return;
    }

    setFriendRows((data as InteraksiRow[]) ?? []);
  }, []);

  // Friend Real-Time Subscription
  useEffect(() => {
    if (!entered || !friendSession || isOwnerMode) return;
    const code = friendSession.roomCode;

    void fetchFriendRows(code);

    if (!supabase || !isSupabaseConfigured) return;

    const channel = supabase
      .channel(`ruangsapa_room_${code}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: TABLE_INTERAKSI,
          filter: `room_code=eq.${code}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const incoming = payload.new as InteraksiRow;
            setFriendRows((prev) =>
              prev.some((r) => r.id === incoming.id) ? prev : [incoming, ...prev]
            );
          } else if (payload.eventType === 'UPDATE') {
            const incoming = payload.new as InteraksiRow;
            setFriendRows((prev) => {
              const exists = prev.some((r) => r.id === incoming.id);
              if (!exists) return [incoming, ...prev];
              return prev.map((r) => (r.id === incoming.id ? incoming : r));
            });
            if (incoming.balasan_aku && incoming.balasan_aku.trim()) {
              setTwinExpression('happy');
              setTwinDialogue(
                `Ada balasan baru dariku untuk "${incoming.topik}" kamu! Cek di Kotak Obrolan & Balasan ya.`
              );
            }
          } else if (payload.eventType === 'DELETE') {
            const deletedId = (payload.old as { id?: string })?.id;
            if (deletedId) {
              setFriendRows((prev) => prev.filter((r) => r.id !== deletedId));
            }
          }
        }
      )
      .subscribe();

    return () => {
      void supabase?.removeChannel(channel);
    };
  }, [entered, friendSession, isOwnerMode, fetchFriendRows]);

  // Fetch Owner Rows
  const fetchOwnerRows = useCallback(async () => {
    if (!supabase || !isSupabaseConfigured) {
      setOwnerSyncError(
        'Supabase belum terhubung. Atur VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY terlebih dahulu.'
      );
      return;
    }

    setIsLoadingOwnerRows(true);
    setOwnerSyncError(null);
    const { data, error } = await supabase
      .from(TABLE_INTERAKSI)
      .select('*')
      .order('created_at', { ascending: false });

    setIsLoadingOwnerRows(false);

    if (error) {
      setOwnerSyncError(`Gagal memuat data Supabase: ${error.message}`);
      return;
    }

    setOwnerRows((data as InteraksiRow[]) ?? []);
  }, []);

  // Owner Real-Time Subscription
  useEffect(() => {
    if (!isOwnerMode) return;
    void fetchOwnerRows();

    if (!supabase || !isSupabaseConfigured) return;

    const channel = supabase
      .channel('ruangsapa_owner_all')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: TABLE_INTERAKSI,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const incoming = payload.new as InteraksiRow;
            setOwnerRows((prev) =>
              prev.some((r) => r.id === incoming.id) ? prev : [incoming, ...prev]
            );
          } else if (payload.eventType === 'UPDATE') {
            const incoming = payload.new as InteraksiRow;
            setOwnerRows((prev) => {
              const exists = prev.some((r) => r.id === incoming.id);
              if (!exists) return [incoming, ...prev];
              return prev.map((r) => (r.id === incoming.id ? incoming : r));
            });
          } else if (payload.eventType === 'DELETE') {
            const deletedId = (payload.old as { id?: string })?.id;
            if (deletedId) {
              setOwnerRows((prev) => prev.filter((r) => r.id !== deletedId));
            }
          }
        }
      )
      .subscribe();

    return () => {
      void supabase?.removeChannel(channel);
    };
  }, [isOwnerMode, fetchOwnerRows]);

  const handleSubmitInteraksi = useCallback(
    async (
      topik: InteraksiTopik,
      pertanyaan: string,
      pesanTeman: string
    ): Promise<{ ok: boolean; error?: string }> => {
      if (!friendSession) {
        return { ok: false, error: 'Silakan masuk ke ruang privat dulu.' };
      }

      if (!supabase || !isSupabaseConfigured) {
        return {
          ok: false,
          error: 'Tersimpan lokal (Supabase belum dikonfigurasi pada environment).',
        };
      }

      const { data, error } = await supabase
        .from(TABLE_INTERAKSI)
        .insert([
          {
            room_code: friendSession.roomCode,
            nama_teman: friendSession.namaTeman,
            topik,
            pertanyaan,
            pesan_teman: pesanTeman,
            balasan_aku: null,
          },
        ])
        .select()
        .single();

      if (error) {
        return { ok: false, error: `Gagal mengirim ke database: ${error.message}` };
      }

      if (data) {
        const created = data as InteraksiRow;
        setFriendRows((prev) =>
          prev.some((r) => r.id === created.id) ? prev : [created, ...prev]
        );
      }

      return { ok: true };
    },
    [friendSession]
  );

  const handleOwnerSendReply = useCallback(
    async (rowId: string, replyText: string): Promise<{ ok: boolean; error?: string }> => {
      if (!supabase || !isSupabaseConfigured) {
        return { ok: false, error: 'Supabase belum terhubung.' };
      }

      const { data, error } = await supabase
        .from(TABLE_INTERAKSI)
        .update({ balasan_aku: replyText })
        .eq('id', rowId)
        .select()
        .single();

      if (error) {
        return { ok: false, error: error.message };
      }

      if (data) {
        const updated = data as InteraksiRow;
        setOwnerRows((prev) =>
          prev.map((r) => (r.id === updated.id ? updated : r))
        );
      }

      return { ok: true };
    },
    []
  );

  const handleJoinRoom = (session: FriendSession) => {
    setFriendSession(session);
    writeStorage('ruangsapa_friend_session_v1', session);
    setIsSwitchingRoom(false);
    setTwinExpression('happy');
    setTwinDialogue(
      `Halo ${session.namaTeman}! Ruang privat kode ${session.roomCode} siap dipakai. Semua pesan & balasanku bakal muncul real-time di sini.`
    );
  };

  const handleSwitchRoom = () => {
    removeStorage('ruangsapa_friend_session_v1');
    setFriendRows([]);
    setIsSwitchingRoom(true);
  };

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

  // Render Secret Mode Pemilik
  if (isOwnerMode) {
    return (
      <OwnerDashboard
        rows={ownerRows}
        isLoading={isLoadingOwnerRows}
        isSupabaseReady={isSupabaseConfigured}
        dbError={ownerSyncError}
        onRefresh={() => void fetchOwnerRows()}
        onSendReply={handleOwnerSendReply}
        onExitOwnerMode={() => setIsOwnerMode(false)}
      />
    );
  }

  const pinModalElement = showPinModal ? (
    <OwnerPinModal
      onSuccess={() => {
        setShowPinModal(false);
        setIsOwnerMode(true);
      }}
      onClose={() => setShowPinModal(false)}
    />
  ) : null;

  // Step 1: Welcome Door (Apology Letter)
  if (!entered) {
    return (
      <>
        <WelcomeDoor
          onEnter={() => {
            setEntered(true);
            setTwinExpression('happy');
          }}
          onBrandTap={handleSecretBrandTap}
        />
        {pinModalElement}
      </>
    );
  }

  // Step 2: Friend Private Room Login
  if (!friendSession || isSwitchingRoom) {
    return (
      <>
        <RoomEntry
          initialSession={friendSession}
          onJoinRoom={handleJoinRoom}
          onBrandTap={handleSecretBrandTap}
        />
        {pinModalElement}
      </>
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

  const repliedCount = friendRows.filter((r) => Boolean(r.balasan_aku?.trim())).length;

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2E2622]">
      {pinModalElement}

      {/* Sticky Top Bar (3-Zone Contract) */}
      <header className="sticky top-0 z-30 h-14 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={handleSecretBrandTap}
            className="font-display text-lg font-semibold tracking-tight text-[#2E2622] hover:text-[#D96B6B] transition-colors whitespace-nowrap shrink-0 cursor-pointer select-none"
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
              onClick={() => handleTabSelect('nostalgia')}
              className={`hover:text-[#2E2622] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'nostalgia' ? 'text-[#2E2622] underline underline-offset-4 decoration-[#D96B6B]' : ''
              }`}
            >
              Wishlist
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
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleTabSelect('obrolan')}
              className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Kotak Obrolan{repliedCount > 0 ? ` (${repliedCount})` : ''}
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
                <span>Halo, {friendSession.namaTeman} · {friendSession.roomCode}</span>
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

              <div className="w-full flex items-center justify-between text-xs text-[#8A7B73] pt-1">
                <span>Klik avatar buat pengingat</span>
                <button
                  type="button"
                  onClick={handleSwitchRoom}
                  className="text-[#5C4F48] hover:text-[#2E2622] underline underline-offset-4 cursor-pointer"
                >
                  Ganti Akun/Ruang
                </button>
              </div>
            </div>
          </aside>

          {/* Right Column: 8 Interactive Spaces */}
          <div className="lg:col-span-8 space-y-6">
            <nav
              aria-label="Menu Utama"
              className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 bg-[#F2EBE1] p-1.5 rounded-2xl"
            >
              {FEATURE_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabSelect(tab.id)}
                    className={`min-h-[48px] px-1.5 py-2 rounded-xl flex flex-col items-center justify-center gap-1 text-center transition-all cursor-pointer ${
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
                  interaksiRows={friendRows}
                  onAddEntry={(entry) => setCurhatEntries((prev) => [entry, ...prev])}
                  onDeleteEntry={(id) =>
                    setCurhatEntries((prev) => prev.filter((e) => e.id !== id))
                  }
                  onSubmitInteraksi={handleSubmitInteraksi}
                  onTwinReact={handleTwinReact}
                />
              )}

              {activeTab === 'deeptalk' && (
                <DeepTalkDeck
                  notes={deepTalkNotes}
                  interaksiRows={friendRows}
                  onSaveNote={(cardId, note) =>
                    setDeepTalkNotes((prev) => ({ ...prev, [cardId]: note }))
                  }
                  onSubmitInteraksi={handleSubmitInteraksi}
                  onTwinReact={handleTwinReact}
                />
              )}

              {activeTab === 'nostalgia' && (
                <MemoryCapsule
                  memories={nostalgiaMemories}
                  wishes={wishes}
                  interaksiRows={friendRows}
                  onAddMemory={(mem) => setNostalgiaMemories((prev) => [mem, ...prev])}
                  onDeleteMemory={(id) =>
                    setNostalgiaMemories((prev) => prev.filter((m) => m.id !== id))
                  }
                  onAddWish={(w) => setWishes((prev) => [w, ...prev])}
                  onDeleteWish={(id) =>
                    setWishes((prev) => prev.filter((w) => w.id !== id))
                  }
                  onSubmitInteraksi={handleSubmitInteraksi}
                  onTwinReact={handleTwinReact}
                />
              )}

              {activeTab === 'obrolan' && (
                <InboxTab
                  session={friendSession}
                  rows={friendRows}
                  isLoading={isLoadingFriendRows}
                  syncError={friendSyncError}
                  onRefresh={() => void fetchFriendRows(friendSession.roomCode)}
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
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleSwitchRoom}
            className="text-[#5C4F48] hover:text-[#2E2622] underline underline-offset-4 cursor-pointer min-h-[36px] px-2"
          >
            Ganti Akun/Ruang
          </button>
          <button
            type="button"
            onClick={() => setEntered(false)}
            className="text-[#5C4F48] hover:text-[#2E2622] underline underline-offset-4 cursor-pointer min-h-[36px] px-2"
          >
            Balik ke Halaman Pembuka
          </button>
        </div>
      </footer>
    </div>
  );
}
