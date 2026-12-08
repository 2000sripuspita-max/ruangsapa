import React, { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, RotateCw, Send, Shuffle } from 'lucide-react';
import { DEEP_TALK_CARDS } from '../data/companionData';
import {
  DeepTalkCategory,
  InteraksiRow,
  InteraksiTopik,
  TwinExpression,
} from '../types';
import { ReplyBubbleList } from './ReplyBubbleList';

interface DeepTalkDeckProps {
  notes: Record<string, string>;
  interaksiRows: InteraksiRow[];
  onSaveNote: (cardId: string, note: string) => void;
  onSubmitInteraksi: (
    topik: InteraksiTopik,
    pertanyaan: string,
    pesanTeman: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onTwinReact: (expression: TwinExpression, message: string) => void;
}

const CATEGORIES: { id: DeepTalkCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'hobi-tontonan', label: 'Hobi & Tontonan' },
  { id: 'keseharian', label: 'Keseharian' },
  { id: 'pencapaian', label: 'Pencapaian' },
  { id: 'isi-pikiran', label: 'Isi Pikiran' },
  { id: 'random', label: 'Random' },
];

export const DeepTalkDeck: React.FC<DeepTalkDeckProps> = ({
  notes,
  interaksiRows,
  onSaveNote,
  onSubmitInteraksi,
  onTwinReact,
}) => {
  const [category, setCategory] = useState<DeepTalkCategory>('semua');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendFeedback, setSendFeedback] = useState<string | null>(null);

  const filteredCards = useMemo(() => {
    if (category === 'semua') return DEEP_TALK_CARDS;
    return DEEP_TALK_CARDS.filter((c) => c.category === category);
  }, [category]);

  const safeIndex = currentIndex % filteredCards.length;
  const activeCard = filteredCards[safeIndex];
  const currentDraft = notes[activeCard.id] ?? '';

  const handleCategoryChange = (nextCategory: DeepTalkCategory) => {
    setCategory(nextCategory);
    setCurrentIndex(0);
    setIsFlipped(false);
    setSendFeedback(null);
  };

  const handleFlip = () => {
    const next = !isFlipped;
    setIsFlipped(next);
    if (next) {
      onTwinReact(
        'idle',
        'Penasaran nih sama jawaban versi kamu sekarang! Tulis aja di bawah lalu klik Kirim Jawaban ke Aku.'
      );
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setSendFeedback(null);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setSendFeedback(null);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setSendFeedback(null);
    if (filteredCards.length <= 1) return;
    let nextIdx = safeIndex;
    while (nextIdx === safeIndex) {
      nextIdx = Math.floor(Math.random() * filteredCards.length);
    }
    setCurrentIndex(nextIdx);
    onTwinReact('playful', 'Kartu udah dikocok! Coba klik buat lihat pertanyaannya.');
  };

  const handleSendAnswer = async () => {
    const trimmed = currentDraft.trim();
    if (!trimmed || isSending) return;

    setIsSending(true);
    setSendFeedback(null);

    const res = await onSubmitInteraksi('Deep Talk', activeCard.question, trimmed);
    setIsSending(false);

    if (res.ok) {
      setSendFeedback('Jawabanmu udah terkirim! Balasanku nanti muncul otomatis di bawah.');
      onTwinReact(
        'happy',
        'Makasih udah jawab kartu ini! Aku baca dulu ya, nanti balasanku muncul di kotak obrolan.'
      );
    } else {
      setSendFeedback(res.error ?? 'Jawaban tersimpan lokal di perangkatmu.');
    }
  };

  const deepTalkRows = interaksiRows.filter((r) => r.topik === 'Deep Talk');

  return (
    <section aria-labelledby="deeptalk-heading" className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#8A7B73] mb-1">
          02 · Kartu Deep Talk Santai
        </p>
        <h2 id="deeptalk-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
          Catch up santai lewat kartu pertanyaan
        </h2>
        <p className="text-sm sm:text-[15px] text-[#5C4F48] mt-1.5 leading-relaxed">
          Klik kartunya untuk membalik, tulis jawabanmu, lalu kirim ke aku biar kita bisa saling balas di sini!
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EBE1] rounded-2xl">
        {CATEGORIES.map((cat) => {
          const active = cat.id === category;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#FFFDF9] text-[#2E2622] shadow-xs'
                  : 'text-[#6B5E57] hover:text-[#2E2622]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <div
          role="button"
          tabIndex={0}
          onClick={handleFlip}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleFlip();
            }
          }}
          aria-pressed={isFlipped}
          aria-label={isFlipped ? 'Kartu terbuka, klik untuk menutup kembali' : 'Klik untuk membalik kartu deep talk'}
          className={`relative w-full min-h-[290px] sm:min-h-[320px] cursor-pointer transform-style-3d transition-transform duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B6B] rounded-3xl ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Card Front */}
          <div className="absolute inset-0 backface-hidden bg-[#FFFDF9] border border-[#E6DDD0] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#8A7B73]">
              <span>{activeCard.categoryLabel}</span>
              <span className="tabular-nums">
                Kartu {safeIndex + 1} / {filteredCards.length}
              </span>
            </div>

            <div className="my-auto py-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F4ECE1] text-[#D96B6B] mx-auto flex items-center justify-center">
                <RotateCw className="w-5 h-5" />
              </div>
              <p className="font-display text-xl sm:text-2xl font-medium text-[#2E2622] [text-wrap:balance]">
                Ketuk kartu ini untuk buka pertanyaan
              </p>
              <p className="text-xs sm:text-sm text-[#786A62]">
                Kategori: {activeCard.categoryLabel}
              </p>
            </div>

            <div className="text-center text-xs font-medium text-[#D96B6B]">
              Klik kartu untuk membalik
            </div>
          </div>

          {/* Card Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#F9F3EA] border border-[#DFD2C0] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#8A7B73]">
              <span className="font-semibold text-[#B55252]">{activeCard.categoryLabel}</span>
              <span className="tabular-nums">
                {safeIndex + 1} / {filteredCards.length}
              </span>
            </div>

            <div className="my-auto py-4 space-y-4">
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#2E2622] leading-snug [text-wrap:balance]">
                &ldquo;{activeCard.question}&rdquo;
              </p>
              <p className="text-sm text-[#5C4F48] leading-relaxed">
                {activeCard.followUpNote}
              </p>
            </div>

            <div className="text-xs text-[#8A7B73] flex items-center justify-between">
              <span>Klik lagi untuk menutup</span>
              <span>Pertanyaan santai</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#E6DDD0] hover:bg-[#F2EBE1] text-sm font-medium text-[#2E2622] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#E6DDD0] hover:bg-[#F2EBE1] text-sm font-medium text-[#2E2622] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#688F7A] hover:bg-[#577B68] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Shuffle className="w-4 h-4" />
          <span>Acak Kartu</span>
        </button>
      </div>

      {/* Answer & Send to Database */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={`note-${activeCard.id}`}
            className="text-sm font-semibold text-[#2E2622]"
          >
            Jawabanmu untuk kartu ini
          </label>
          {currentDraft.trim() && (
            <span className="text-xs font-medium text-[#456B57]">Draf tersimpan</span>
          )}
        </div>
        <textarea
          id={`note-${activeCard.id}`}
          rows={3}
          value={currentDraft}
          onChange={(e) => onSaveNote(activeCard.id, e.target.value)}
          placeholder="Tulis jawabanmu di sini lalu klik tombol Kirim Jawaban ke Aku..."
          className="w-full rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-3 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40 focus:border-[#D96B6B]"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          {sendFeedback ? (
            <span className="text-xs font-medium text-[#456B57] inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{sendFeedback}</span>
            </span>
          ) : (
            <span className="text-xs text-[#8A7B73]">
              Kirim jawaban supaya bisa aku baca &amp; balas langsung!
            </span>
          )}

          <button
            type="button"
            disabled={!currentDraft.trim() || isSending}
            onClick={() => void handleSendAnswer()}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span>{isSending ? 'Mengirim...' : 'Kirim Jawaban ke Aku'}</span>
          </button>
        </div>
      </div>

      {/* Two-way Deep Talk Replies */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-[#2E2622]">
            Jawaban Deep Talk &amp; Balasan
          </h3>
          <span className="text-xs text-[#8A7B73] tabular-nums">
            {deepTalkRows.length} jawaban
          </span>
        </div>

        <ReplyBubbleList
          rows={deepTalkRows}
          emptyMessage="Belum ada jawaban Deep Talk yang kamu kirim. Pilih satu kartu dan kirim jawabanmu di atas!"
          showTopicLabel={false}
        />
      </div>
    </section>
  );
};
