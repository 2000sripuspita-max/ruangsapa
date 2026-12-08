import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Send, Trash2 } from 'lucide-react';
import { STICKER_OPTIONS } from '../data/companionData';
import { CurhatEntry, StickerId, TwinExpression } from '../types';

interface CurhatRoomProps {
  entries: CurhatEntry[];
  onAddEntry: (entry: CurhatEntry) => void;
  onDeleteEntry: (id: string) => void;
  onTwinReact: (expression: TwinExpression, message: string) => void;
}

export const CurhatRoom: React.FC<CurhatRoomProps> = ({
  entries,
  onAddEntry,
  onDeleteEntry,
  onTwinReact,
}) => {
  const [selectedSticker, setSelectedSticker] = useState<StickerId>('kangen-mabar');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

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
    if (!trimmed) return;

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

    try {
      await navigator.clipboard.writeText(formatShareText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2600);
    }

    onTwinReact(
      'tos',
      'Mantap! Pesannya udah disalin & disimpan. Tinggal paste ke chat WhatsApp atau kirim langsung lewat tombol sebelah ya!'
    );
    setMessage('');
  };

  const handleSaveOnly = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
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
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
    onTwinReact('happy', 'Sip! Catatanmu udah tersimpan rapi di browser ini.');
    setMessage('');
  };

  const encodedText = encodeURIComponent(formatShareText());
  const whatsappUrl = `https://wa.me/6287842818825?text=${encodedText}`;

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
          Mau protes karena aku ngilang, cerita kabar terbaru, atau sekadar say hi—pilih stiker reaksimu lalu tulis bebas!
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
            disabled={!message.trim()}
            onClick={handleSendToMe}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Tersalin ke Clipboard!' : 'Kirim ke Aku'}</span>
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

          <button
            type="button"
            disabled={!message.trim()}
            onClick={handleSaveOnly}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F2EBE1] hover:bg-[#E8DDD0] disabled:opacity-45 disabled:cursor-not-allowed text-[#2E2622] text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            <span>Simpan Lokal</span>
          </button>
        </div>

        <p className="text-xs text-[#8A7B73]">
          Tombol &ldquo;Kirim ke WhatsApp Aku&rdquo; langsung mengarah ke chat WhatsApp +62 878-4281-8825 dengan pesanmu terisi otomatis.
        </p>

        {(copied || savedNotice) && (
          <p className="text-xs font-medium text-[#456B57]">
            {copied
              ? 'Pesan berhasil disalin! Tinggal paste ke chat WhatsApp (+62 878-4281-8825) atau klik tombol di atas.'
              : 'Pesanmu tersimpan aman di browser ini.'}
          </p>
        )}
      </div>

      {/* Saved Local Notes */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-[#2E2622]">
            Catatan Tersimpanmu
          </h3>
          <span className="text-xs text-[#8A7B73] tabular-nums">
            {entries.length} catatan
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-dashed border-[#DFD5C7] rounded-2xl p-6 text-center">
            <p className="text-sm text-[#786A62]">
              Belum ada catatan. Tulis aja unek-unek atau kabarmu di atas, nanti otomatis tersimpan rapi di perangkatmu.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => {
              const stickerLabel =
                STICKER_OPTIONS.find((s) => s.id === entry.sticker)?.label ?? entry.sticker;
              return (
                <article
                  key={entry.id}
                  className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A7B73]">
                      <span className="font-semibold text-[#B55252]">{stickerLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.createdAt}</span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#2E2622] whitespace-pre-wrap leading-relaxed break-words">
                      {entry.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label="Hapus catatan"
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#9A8C84] hover:text-[#B55252] hover:bg-[#FAF6F0] transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
