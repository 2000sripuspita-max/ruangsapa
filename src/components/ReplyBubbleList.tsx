import React from 'react';
import { Clock3 } from 'lucide-react';
import { InteraksiRow } from '../types';
import { TwinMascot } from './TwinMascot';

interface ReplyBubbleListProps {
  rows: InteraksiRow[];
  emptyMessage: string;
  showTopicLabel?: boolean;
}

function formatRowTime(iso?: string): string {
  if (!iso) return 'Baru saja';
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Baru saja';
  }
}

export const ReplyBubbleList: React.FC<ReplyBubbleListProps> = ({
  rows,
  emptyMessage,
  showTopicLabel = true,
}) => {
  if (rows.length === 0) {
    return (
      <div className="bg-[#FFFDF9] border border-dashed border-[#DFD5C7] rounded-2xl p-6 text-center">
        <p className="text-sm text-[#786A62]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {rows.map((row) => {
        const hasReply = Boolean(row.balasan_aku && row.balasan_aku.trim().length > 0);
        return (
          <article
            key={row.id}
            className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-4 sm:p-5 space-y-3.5 transition-all"
          >
            {/* Header Metadata (Zero-Pill Clean Text) */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A7B73]">
              <div className="flex flex-wrap items-center gap-2">
                {showTopicLabel && (
                  <>
                    <span className="font-semibold text-[#B55252]">{row.topik}</span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{formatRowTime(row.created_at)}</span>
              </div>
              {hasReply ? (
                <span className="font-medium text-[#456B57]">Sudah dibalas</span>
              ) : (
                <span className="text-[#8A7B73]">Terkirim</span>
              )}
            </div>

            {/* Context / Question */}
            {row.pertanyaan && (
              <p className="text-xs sm:text-sm text-[#6B5E57] bg-[#FAF6F0] rounded-xl px-3.5 py-2 border border-[#EFE7DB]">
                {row.pertanyaan}
              </p>
            )}

            {/* Friend's Message */}
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#8A7B73]">
                Pesan dari {row.nama_teman}
              </p>
              <p className="text-sm sm:text-[15px] text-[#2E2622] whitespace-pre-wrap leading-relaxed break-words">
                {row.pesan_teman}
              </p>
            </div>

            {/* Owner Reply or Waiting State */}
            <div className="pt-2 border-t border-[#EFE7DB]">
              {hasReply ? (
                <div className="flex items-start gap-3 bg-[#F6EFE6] border border-[#E6D9C9] rounded-2xl p-3.5 sm:p-4 animate-fade-in">
                  <div className="shrink-0 -mt-1 -ml-1">
                    <div className="w-12 h-12 overflow-hidden flex items-center justify-center">
                      <div className="scale-[0.42] origin-center">
                        <TwinMascot expression="happy" size="sm" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#B55252]">
                      Balasan dari aku
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#2E2622] whitespace-pre-wrap leading-relaxed break-words">
                      {row.balasan_aku}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#8A7B73] py-1">
                  <Clock3 className="w-4 h-4 text-[#C97B63] shrink-0" />
                  <span>Menunggu balasan dari aku... ⏳</span>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
};
