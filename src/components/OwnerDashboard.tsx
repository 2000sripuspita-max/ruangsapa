import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, LogOut, RefreshCw, Send, Users } from 'lucide-react';
import { InteraksiRow } from '../types';

interface OwnerDashboardProps {
  rows: InteraksiRow[];
  isLoading: boolean;
  isSupabaseReady: boolean;
  dbError: string | null;
  onRefresh: () => void;
  onSendReply: (rowId: string, replyText: string) => Promise<{ ok: boolean; error?: string }>;
  onExitOwnerMode: () => void;
}

interface FriendGroup {
  key: string;
  nama_teman: string;
  room_code: string;
  totalCount: number;
  unreadCount: number;
  latestAt: string;
  items: InteraksiRow[];
}

function formatTime(iso?: string): string {
  if (!iso) return 'Baru saja';
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Baru saja';
  }
}

export const OwnerDashboard: React.FC<OwnerDashboardProps> = ({
  rows,
  isLoading,
  isSupabaseReady,
  dbError,
  onRefresh,
  onSendReply,
  onExitOwnerMode,
}) => {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [draftReplies, setDraftReplies] = useState<Record<string, string>>({});
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});

  const groups = useMemo<FriendGroup[]>(() => {
    const map = new Map<string, FriendGroup>();
    for (const row of rows) {
      const cleanCode = (row.room_code || 'UNKNOWN').toUpperCase();
      const cleanName = row.nama_teman || 'Teman';
      const key = `${cleanCode}::${cleanName.toLowerCase()}`;

      const existing = map.get(key);
      const isUnread = !row.balasan_aku || row.balasan_aku.trim().length === 0;

      if (!existing) {
        map.set(key, {
          key,
          nama_teman: cleanName,
          room_code: cleanCode,
          totalCount: 1,
          unreadCount: isUnread ? 1 : 0,
          latestAt: row.created_at ?? '',
          items: [row],
        });
      } else {
        existing.totalCount += 1;
        if (isUnread) existing.unreadCount += 1;
        existing.items.push(row);
      }
    }

    return Array.from(map.values()).sort((a, b) => {
      if (a.unreadCount !== b.unreadCount) return b.unreadCount - a.unreadCount;
      return b.latestAt.localeCompare(a.latestAt);
    });
  }, [rows]);

  const activeGroup = groups.find((g) => g.key === selectedKey) ?? groups[0] ?? null;

  const totalUnread = groups.reduce((acc, g) => acc + g.unreadCount, 0);

  const handleSubmitReply = async (row: InteraksiRow) => {
    const text = (draftReplies[row.id] ?? row.balasan_aku ?? '').trim();
    if (!text) return;

    setSendingId(row.id);
    const result = await onSendReply(row.id, text);
    setSendingId(null);

    if (result.ok) {
      setFeedbackMap((prev) => ({
        ...prev,
        [row.id]: 'Balasan terkirim secara real-time!',
      }));
      setTimeout(() => {
        setFeedbackMap((prev) => {
          const next = { ...prev };
          delete next[row.id];
          return next;
        });
      }, 2500);
    } else {
      setFeedbackMap((prev) => ({
        ...prev,
        [row.id]: result.error || 'Gagal mengirim balasan.',
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2E2622]">
      {/* Owner Top Bar */}
      <header className="sticky top-0 z-30 h-14 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display text-lg font-semibold text-[#2E2622] whitespace-nowrap">
              RuangSapa · Mode Pemilik
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#F2EBE1] hover:bg-[#E7DDD0] text-xs font-medium text-[#2E2622] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>

            <button
              type="button"
              onClick={onExitOwnerMode}
              className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar Mode Pemilik</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#8A7B73] mb-1">
              Dashboard Balasan Real-Time
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
              Pesan dari Teman-Temanmu
            </h1>
            <p className="text-sm text-[#5C4F48] mt-1">
              Pilih nama teman untuk membaca semua curhatan, jawaban Deep Talk, atau wishlist mereka lalu balas langsung dari sini.
            </p>
          </div>

          <div className="text-xs text-[#8A7B73] tabular-nums">
            {groups.length} teman · {totalUnread} pesan belum dibalas
          </div>
        </div>

        {!isSupabaseReady && (
          <div className="bg-[#FDF3F2] border border-[#EBC6C2] rounded-2xl p-5 space-y-2">
            <p className="text-sm font-semibold text-[#9B413C]">
              Supabase belum terhubung
            </p>
            <p className="text-xs sm:text-sm text-[#5C4F48] leading-relaxed">
              Tambahkan <code className="font-mono">VITE_SUPABASE_URL</code> dan{' '}
              <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> di panel Secrets/Environment Variables, lalu pastikan tabel{' '}
              <code className="font-mono">interaksi_ruangsapa</code> dan Realtime sudah aktif di proyek Supabase kamu.
            </p>
          </div>
        )}

        {dbError && (
          <div className="bg-[#FDF3F2] border border-[#EBC6C2] rounded-2xl p-4 text-xs sm:text-sm text-[#9B413C]">
            {dbError}
          </div>
        )}

        {groups.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-dashed border-[#DFD5C7] rounded-3xl p-10 text-center space-y-2">
            <Users className="w-7 h-7 text-[#9A8C84] mx-auto" />
            <p className="font-display text-lg font-semibold text-[#2E2622]">
              Belum ada pesan yang masuk
            </p>
            <p className="text-sm text-[#786A62]">
              Begitu ada teman yang masuk ruang privat dan mengirim curhatan, jawaban Deep Talk, atau wishlist, namanya langsung muncul di sini secara otomatis.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Friends List */}
            <aside className="lg:col-span-4 bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl divide-y divide-[#EFE7DB]">
              <div className="p-4 flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-[#2E2622]">
                  Daftar Teman ({groups.length})
                </h2>
                <span className="text-xs text-[#8A7B73]">Urut belum dibalas</span>
              </div>

              {groups.map((group) => {
                const isSelected = activeGroup?.key === group.key;
                return (
                  <button
                    key={group.key}
                    type="button"
                    onClick={() => setSelectedKey(group.key)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected ? 'bg-[#F7EFE6]' : 'hover:bg-[#FAF6F0]'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm sm:text-[15px] font-semibold text-[#2E2622] truncate">
                        {group.nama_teman}
                      </p>
                      <p className="text-xs text-[#8A7B73] tabular-nums">
                        Kode: <span className="font-mono">{group.room_code}</span> · {group.totalCount} kiriman
                      </p>
                    </div>

                    {group.unreadCount > 0 ? (
                      <span className="text-xs font-semibold text-[#B55252] whitespace-nowrap shrink-0 tabular-nums">
                        {group.unreadCount} baru
                      </span>
                    ) : (
                      <span className="text-xs text-[#456B57] whitespace-nowrap shrink-0">
                        Terbalas
                      </span>
                    )}
                  </button>
                );
              })}
            </aside>

            {/* Right Column: Selected Friend's Messages */}
            <div className="lg:col-span-8 space-y-4">
              {activeGroup && (
                <>
                  <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#8A7B73]">
                        Ruang Privat <span className="font-mono">{activeGroup.room_code}</span>
                      </p>
                      <h2 className="font-display text-xl font-semibold text-[#2E2622]">
                        Kiriman dari {activeGroup.nama_teman}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedKey(null)}
                      className="lg:hidden text-xs font-medium text-[#5C4F48] inline-flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Lihat daftar</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {activeGroup.items.map((row) => {
                      const existingReply = row.balasan_aku ?? '';
                      const currentDraft = draftReplies[row.id] ?? existingReply;
                      const isSending = sendingId === row.id;
                      const feedback = feedbackMap[row.id];

                      return (
                        <article
                          key={row.id}
                          className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A7B73]">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-[#B55252]">{row.topik}</span>
                              <span aria-hidden="true">·</span>
                              <span>{formatTime(row.created_at)}</span>
                            </div>
                            {existingReply ? (
                              <span className="text-[#456B57] font-medium inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Sudah dibalas</span>
                              </span>
                            ) : (
                              <span className="font-semibold text-[#C97B63]">
                                Belum dibalas
                              </span>
                            )}
                          </div>

                          {row.pertanyaan && (
                            <p className="text-xs sm:text-sm text-[#6B5E57] bg-[#FAF6F0] rounded-xl px-3.5 py-2 border border-[#EFE7DB]">
                              {row.pertanyaan}
                            </p>
                          )}

                          <p className="text-sm sm:text-[15px] text-[#2E2622] whitespace-pre-wrap leading-relaxed">
                            {row.pesan_teman}
                          </p>

                          {/* Reply Input */}
                          <div className="pt-3 border-t border-[#EFE7DB] space-y-2.5">
                            <label
                              htmlFor={`reply-${row.id}`}
                              className="block text-xs font-semibold text-[#5C4F48]"
                            >
                              Balasanmu untuk {activeGroup.nama_teman}
                            </label>
                            <textarea
                              id={`reply-${row.id}`}
                              rows={2}
                              value={currentDraft}
                              onChange={(e) =>
                                setDraftReplies((prev) => ({
                                  ...prev,
                                  [row.id]: e.target.value,
                                }))
                              }
                              placeholder="Tulis balasan hangat & santai di sini..."
                              className="w-full rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-3.5 py-2.5 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
                            />

                            <div className="flex flex-wrap items-center justify-between gap-2">
                              {feedback ? (
                                <span className="text-xs font-medium text-[#456B57]">
                                  {feedback}
                                </span>
                              ) : (
                                <span className="text-xs text-[#8A7B73]">
                                  Balasan otomatis muncul di layar {activeGroup.nama_teman} tanpa refresh.
                                </span>
                              )}

                              <button
                                type="button"
                                disabled={isSending || !currentDraft.trim()}
                                onClick={() => void handleSubmitReply(row)}
                                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>
                                  {isSending
                                    ? 'Mengirim...'
                                    : existingReply
                                    ? 'Perbarui Balasan'
                                    : 'Kirim Balasan'}
                                </span>
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
