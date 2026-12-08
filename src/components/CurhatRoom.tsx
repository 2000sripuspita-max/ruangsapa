import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Send, Trash2 } from 'lucide-react';
import { STICKER_OPTIONS } from '../data/companionData';
import { CurhatEntry, InteraksiRow, InteraksiTopik, StickerId, TwinExpression } from '../types';
import { ReplyBubbleList } from './ReplyBubbleList';

interface CurhatRoomProps {
  entries: CurhatEntry[];
  interaksiRows: InteraksiRow[];
  onAddEntry: (entry: CurhatEntry) => void;
  onDeleteEntry: (id: string) => void;
  onSubmitInteraksi: (
    topik: InteraksiTopik,
    pertanyaan: string,
    pesanTeman: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onTwinReact: (expression: TwinExpression, message: string) => void;
}

export const CurhatRoom: React.FC<CurhatRoomProps> = ({
  entries,
  interaksiRows,
  onAddEntry,
  onDeleteEntry,
  onSubmitInteraksi,
  onTwinReact,
}) => {
  const [selectedSticker, setSelectedSticker] = useState<StickerId>('kangen-mabar');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const activeStickerObj =
    STICKER_OPTIONS.find((s) => s.id === selectedSticker) ?? STICKER_OPTIONS[0];

  const handleSelectSticker = (stickerId: StickerId) => {
    setSelectedSticker(stickerId);
    const found = STICKER_OPTIONS.find((s) => s.id === stickerId);
    if (found) {
      onTwinReact(
        stickerId === 'santai' ? 'happy' : stickerId === 'kesel' ? 'shy-letter' : 'idle',
        found.replyFromTwin
      );
    }
  };

  const formatShareText = () => {
    const trimmed = message.trim();
    const header = `[Dari RuangSapa · Stiker: ${activeStickerObj.label}]`;
    return trimmed
      ? `${header}\n\n${trimmed}`
      : `${header}\n\nHalo! Aku lagi pengen bilang: ${activeStickerObj.label}.`;
  };

  const handleSendToMe = async () => {
    const trimmed = message.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    setStatusNotice(null);

    const entry: CurhatEntry = {
      id: `curhat-${Date.now()}`,
      sticker: selectedSticker,
      message: trimmed,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    onAddEntry(entry);

    const res = await onSubmitInteraksi(
      'Curhat',
      `Mood / Stiker: ${activeStickerObj.label}`,
      trimmed
    );

    try {
      await navigator.clipboard.writeText(formatShareText());
    } catch {
      // ignore clipboard errors
    }

    setIsSubmitting(false);

    if (res.ok) {
      setStatusNotice('Terkirim langsung ke ruang obrolan kita! Nanti balasanku bakal muncul otomatis di bawah.');
      onTwinReact(
        'tos',
        'Sip! Curhatanmu udah masuk ke kotak obrolan kita secara real-time. Tunggu balasanku ya!'
      );
      setMessage('');
    } else {
      setStatusNotice(res.error ?? 'Tersimpan di catatan lokal browsermu.');
      onTwinReact(
        'happy',
        'Pesanmu udah tersimpan di sini & disalin. Kamu juga bisa langsung kirim lewat WhatsApp!'
      );
      setMessage('');
    }
  };

  const encodedText = encodeURIComponent(formatShareText());
  const whatsappUrl = `https://wa.me/6287842818825?text=${encodedText}`;

  const curhatRows = interaksiRows.filter((r) => r.topik === 'Curhat');

  return (
    <section aria-labelledby="curhat-heading" className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#8A7B73] mb-1">
          01 · Pojok Curhat &amp; Balasan
        </p>
        <h2 id="curhat-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
          Tumpahin unek-unekmu di sini
        </h2>
        <p className="text-sm sm:text-[15px] text-[#5C4F48] mt-1.5 leading-relaxed">
          Kirim langsung ke dalam aplikasi supaya bisa aku baca dan balas secara real-time, atau langsung lewat WhatsApp!
        </p>
      </div>

      {/* Sticker Picker & Message Box */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <label className="block text-sm font-semibold text-[#2E2622] mb-2.5">
            Pilih stiker reaksi kamu
          </label>
          <div className="flex flex-wrap gap-2">
            {STICKER_OPTIONS.map((sticker) => {
              const active = sticker.id === selectedSticker;
              return (
                <button
                  key={sticker.id}
                  type="button"
                  onClick={() => handleSelectSticker(sticker.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer border whitespace-nowrap ${
                    active
                      ? 'bg-[#D96B6B] text-white border-[#D96B6B] shadow-xs'
                      : 'bg-[#FAF6F0] text-[#4E423C] border-[#E6DDD0] hover:border-[#CBBCAF]'
                  }`}
                >
                  {sticker.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="curhat-textarea" className="block text-sm font-semibold text-[#2E2622] mb-2">
            Pesan atau cerita terbaru kamu
          </label>
          <textarea
            id="curhat-textarea"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Misal: 'Woy kemana aja sih baru nongol! Btw kabar aku sekarang...'"
            className="w-full rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-3 text-sm sm:text-[15px] text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40 focus:border-[#D96B6B] resize-y"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={!message.trim() || isSubmitting}
            onClick={() => void handleSendToMe()}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isSubmitting ? <Copy className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            <span>{isSubmitting ? 'Mengirim...' : 'Kirim ke Aku'}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              onTwinReact('happy', 'Siap! Pesannya langsung ke nomor WhatsApp-ku (+62 878-4281-8825), ditunggu ya!')
            }
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#688F7A] text-[#456B57] hover:bg-[#688F7A]/10 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Kirim ke WhatsApp Aku</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <p className="text-xs text-[#8A7B73]">
          Tombol &ldquo;Kirim ke Aku&rdquo; mengirim pesanmu ke kotak obrolan dua arah di bawah, sedangkan &ldquo;Kirim ke WhatsApp Aku&rdquo; mengarah langsung ke +62 878-4281-8825.
        </p>

        {statusNotice && (
          <p className="text-xs font-medium text-[#456B57] inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 shrink-0" />
            <span>{statusNotice}</span>
          </p>
        )}
      </div>

      {/* Real-Time Two-Way Curhat History */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-[#2E2622]">
            Riwayat Curhat &amp; Balasan
          </h3>
          <span className="text-xs text-[#8A7B73] tabular-nums">
            {curhatRows.length} kiriman
          </span>
        </div>

        <ReplyBubbleList
          rows={curhatRows}
          emptyMessage="Belum ada curhatan yang dikirim ke ruang dua arah ini. Coba tulis satu pesan lalu klik Kirim ke Aku!"
          showTopicLabel={false}
        />
      </div>

      {/* Local Backup Notes if any */}
      {entries.length > 0 && curhatRows.length === 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-[#5C4F48]">
              Catatan Lokal Perangkat
            </h3>
            <span className="text-xs text-[#8A7B73] tabular-nums">
              {entries.length} catatan
            </span>
          </div>
          <div className="space-y-2.5">
            {entries.map((entry) => {
              const stickerLabel =
                STICKER_OPTIONS.find((s) => s.id === entry.sticker)?.label ?? entry.sticker;
              return (
                <article
                  key={entry.id}
                  className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-4 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A7B73]">
                      <span className="font-semibold text-[#B55252]">{stickerLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.createdAt}</span>
                    </div>
                    <p className="text-sm text-[#2E2622] whitespace-pre-wrap leading-relaxed break-words">
                      {entry.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label="Hapus catatan"
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#9A8C84] hover:text-[#B55252] cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
