import React, { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { FriendSession, InteraksiRow, InteraksiTopik } from '../types';
import { ReplyBubbleList } from './ReplyBubbleList';

interface InboxTabProps {
  session: FriendSession;
  rows: InteraksiRow[];
  isLoading: boolean;
  syncError: string | null;
  onRefresh: () => void;
}

type TopicFilter = 'Semua' | InteraksiTopik;

const TOPIC_FILTERS: TopicFilter[] = ['Semua', 'Curhat', 'Deep Talk', 'Wishlist'];

export const InboxTab: React.FC<InboxTabProps> = ({
  session,
  rows,
  isLoading,
  syncError,
  onRefresh,
}) => {
  const [filter, setFilter] = useState<TopicFilter>('Semua');

  const filteredRows = useMemo(() => {
    if (filter === 'Semua') return rows;
    return rows.filter((r) => r.topik === filter);
  }, [filter, rows]);

  const repliedCount = rows.filter((r) => Boolean(r.balasan_aku?.trim())).length;

  return (
    <section aria-labelledby="obrolan-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#8A7B73] mb-1">
            Ruang Privat · Kode {session.roomCode}
          </p>
          <h2 id="obrolan-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
            Kotak Obrolan &amp; Balasan
          </h2>
          <p className="text-sm sm:text-[15px] text-[#5C4F48] mt-1.5 leading-relaxed">
            Semua curhatan, jawaban Deep Talk, dan wishlist yang kamu kirim muncul di sini. Kalau aku sudah membalas, balasannya langsung muncul otomatis tanpa refresh!
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#F2EBE1] hover:bg-[#E7DDD0] text-xs font-medium text-[#2E2622] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Sinkronkan</span>
        </button>
      </div>

      {/* Topic Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EBE1] rounded-2xl">
          {TOPIC_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#FFFDF9] text-[#2E2622] shadow-xs'
                    : 'text-[#6B5E57] hover:text-[#2E2622]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#8A7B73] tabular-nums">
          {rows.length} pesan · {repliedCount} sudah dibalas
        </span>
      </div>

      {syncError && (
        <div className="bg-[#FDF3F2] border border-[#EBC6C2] rounded-2xl p-4 text-xs sm:text-sm text-[#9B413C]">
          {syncError}
        </div>
      )}

      <ReplyBubbleList
        rows={filteredRows}
        emptyMessage="Belum ada pesan terkirim di ruang privat ini. Coba kirim curhatan di Pojok Curhat, jawab kartu Deep Talk, atau tambah Wishlist!"
        showTopicLabel={true}
      />
    </section>
  );
};
