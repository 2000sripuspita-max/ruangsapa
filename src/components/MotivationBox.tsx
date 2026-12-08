import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { REMINDER_MESSAGES } from '../data/companionData';
import { ReminderCategory, ReminderMessage, TwinExpression } from '../types';

interface MotivationBoxProps {
  favoriteIds: string[];
  checkedIds: string[];
  customReminders: ReminderMessage[];
  onToggleFavorite: (id: string) => void;
  onToggleChecked: (id: string) => void;
  onAddCustomReminder: (reminder: ReminderMessage) => void;
  onDeleteCustomReminder: (id: string) => void;
  onTwinReact: (expression: TwinExpression, message: string) => void;
}

const CATEGORIES: { id: ReminderCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'kesehatan', label: 'Kesehatan' },
  { id: 'semangat', label: 'Semangat' },
  { id: 'tenang', label: 'Tenangin Pikiran' },
  { id: 'receh', label: 'Receh' },
];

export const MotivationBox: React.FC<MotivationBoxProps> = ({
  favoriteIds,
  checkedIds,
  customReminders,
  onToggleFavorite,
  onToggleChecked,
  onAddCustomReminder,
  onDeleteCustomReminder,
  onTwinReact,
}) => {
  const [category, setCategory] = useState<ReminderCategory>('semua');
  const [currentMessageId, setCurrentMessageId] = useState<string>(
    REMINDER_MESSAGES[0].id
  );
  const [showAddForm, setShowAddForm] = useState(false);
  const [customText, setCustomText] = useState('');
  const [customCat, setCustomCat] = useState<Exclude<ReminderCategory, 'semua'>>('semangat');

  const allReminders = useMemo(
    () => [...customReminders, ...REMINDER_MESSAGES],
    [customReminders]
  );

  const pool = useMemo(() => {
    if (category === 'semua') return allReminders;
    return allReminders.filter((m) => m.category === category);
  }, [category, allReminders]);

  const activeMessage: ReminderMessage =
    pool.find((m) => m.id === currentMessageId) ?? pool[0];

  const isSaved = favoriteIds.includes(activeMessage.id);

  const handleDrawMessage = () => {
    if (pool.length === 1) {
      onTwinReact('happy', pool[0].text);
      return;
    }
    const candidates = pool.filter((m) => m.id !== activeMessage.id);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    setCurrentMessageId(chosen.id);
    onTwinReact(chosen.category === 'receh' ? 'playful' : 'happy', chosen.text);
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    const catLabelMap: Record<Exclude<ReminderCategory, 'semua'>, string> = {
      kesehatan: 'Pengingat Kesehatan',
      semangat: 'Penyemangat',
      tenang: 'Tenangin Pikiran',
      receh: 'Pengingat Receh',
    };
    const created: ReminderMessage = {
      id: `rem-custom-${Date.now()}`,
      category: customCat,
      categoryLabel: catLabelMap[customCat],
      text: customText.trim(),
      signatureNote: 'Pengingat buatanmu sendiri',
      isCustom: true,
    };
    onAddCustomReminder(created);
    setCurrentMessageId(created.id);
    setCustomText('');
    setShowAddForm(false);
    onTwinReact('happy', `Pengingat baru "${created.text}" udah aku pasang di kotak pengingat!`);
  };

  const favoriteItems = allReminders.filter((m) => favoriteIds.includes(m.id));
  const completedCount = allReminders.filter((m) => checkedIds.includes(m.id)).length;

  return (
    <section aria-labelledby="pengingat-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#8A7B73] mb-1">
            07 · Kotak-Kotak Pengingat RuangSapa
          </p>
          <h2 id="pengingat-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
            Pengingat perhatian ala teman akrab
          </h2>
          <p className="text-sm sm:text-[15px] text-[#5C4F48] mt-1.5 leading-relaxed">
            Acak pengingat di kartu utama atau cek semua kotak pengingat di bawah—bisa ditandai kalau sudah kamu lakukan!
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F2EBE1] hover:bg-[#E7DDD0] text-sm font-medium text-[#2E2622] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddForm ? 'Tutup Form' : 'Buat Pengingat Sendiri'}</span>
        </button>
      </div>

      {/* Add Custom Reminder Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateCustom}
          className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 space-y-4"
        >
          <h3 className="font-display text-lg font-semibold text-[#2E2622]">
            Tambah Kotak Pengingat Versimu
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.filter((c) => c.id !== 'semua').map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCustomCat(cat.id as Exclude<ReminderCategory, 'semua'>)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  customCat === cat.id
                    ? 'bg-[#688F7A] text-white'
                    : 'bg-[#FAF6F0] border border-[#E6DDD0] text-[#5C4F48]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              required
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Misal: Jangan lupa matiin alarm besok kalau libur atau minum vitamin!"
              className="flex-1 min-h-[44px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-2.5 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
            />
            <button
              type="submit"
              disabled={!customText.trim()}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] disabled:opacity-45 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Simpan Kotak
            </button>
          </div>
        </form>
      )}

      {/* Category Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EBE1] rounded-2xl">
        {CATEGORIES.map((cat) => {
          const active = cat.id === category;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategory(cat.id);
                const nextPool =
                  cat.id === 'semua'
                    ? allReminders
                    : allReminders.filter((m) => m.category === cat.id);
                if (nextPool.length > 0) {
                  setCurrentMessageId(nextPool[0].id);
                }
              }}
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

      {/* Active Spotlight Reminder Card */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between text-xs text-[#8A7B73]">
          <span className="font-semibold text-[#B55252]">
            {activeMessage.categoryLabel}
          </span>
          <span>Sorotan Pengingat</span>
        </div>

        <blockquote className="font-display text-xl sm:text-2xl font-medium text-[#2E2622] leading-snug [text-wrap:balance]">
          &ldquo;{activeMessage.text}&rdquo;
        </blockquote>

        <p className="text-xs sm:text-sm text-[#786A62]">
          — {activeMessage.signatureNote}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleDrawMessage}
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Ambil Pengingat Acak</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(activeMessage.id)}
            className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer border ${
              isSaved
                ? 'bg-[#F9EFEA] border-[#D96B6B]/50 text-[#B55252]'
                : 'bg-[#FAF6F0] border-[#E6DDD0] text-[#4E423C] hover:bg-[#F2EBE1]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Tersimpan di Favorit' : 'Simpan Pengingat'}</span>
          </button>
        </div>
      </div>

      {/* All Reminder Boxes Grid */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#2E2622]">
            Semua Kotak Pengingat
          </h3>
          <span className="text-xs text-[#8A7B73] tabular-nums">
            {pool.length} kotak · {completedCount} sudah dilakukan
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {pool.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            const isBookmarked = favoriteIds.includes(item.id);

            return (
              <article
                key={item.id}
                className={`border rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isChecked
                    ? 'bg-[#F4F7F4] border-[#B8CEBF]'
                    : 'bg-[#FFFDF9] border-[#E6DDD0]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8A7B73]">
                    <span className="font-semibold text-[#B55252]">
                      {item.categoryLabel}
                    </span>
                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomReminder(item.id)}
                        aria-label="Hapus pengingat buatanmu"
                        className="text-[#9A8C84] hover:text-[#B55252] cursor-pointer p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentMessageId(item.id);
                      onTwinReact(
                        item.category === 'receh' ? 'playful' : 'happy',
                        item.text
                      );
                    }}
                    className="text-left w-full cursor-pointer group"
                  >
                    <p
                      className={`text-sm sm:text-[15px] leading-relaxed group-hover:text-[#D96B6B] transition-colors ${
                        isChecked ? 'text-[#456B57]' : 'text-[#2E2622]'
                      }`}
                    >
                      {item.text}
                    </p>
                  </button>

                  <p className="text-xs text-[#8A7B73]">
                    {item.signatureNote}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFE7DB]">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleChecked(item.id);
                      if (!isChecked) {
                        onTwinReact(
                          'tos',
                          `Keren! "${item.categoryLabel}" udah beres kamu lakuin. Tos dulu ✋`
                        );
                      }
                    }}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-[#688F7A] text-white'
                        : 'bg-[#FAF6F0] hover:bg-[#F2EBE1] text-[#4E423C]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isChecked ? 'Udah Dilakuin' : 'Tandai Selesai'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item.id)}
                    aria-label={isBookmarked ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isBookmarked
                        ? 'bg-[#F9EAE6] text-[#B55252]'
                        : 'text-[#786A62] hover:bg-[#FAF6F0]'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                    <span>{isBookmarked ? 'Favorit' : 'Simpan'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Saved Favorite Reminders */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-[#2E2622]">
            Pengingat Favoritmu
          </h3>
          <span className="text-xs text-[#8A7B73] tabular-nums">
            {favoriteItems.length} tersimpan
          </span>
        </div>

        {favoriteItems.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-dashed border-[#DFD5C7] rounded-2xl p-5 text-center">
            <p className="text-sm text-[#786A62]">
              Belum ada pengingat yang ditandai favorit. Klik &ldquo;Simpan&rdquo; di kotak mana saja yang paling cocok buatmu!
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {favoriteItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-4 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#B55252]">
                    {item.categoryLabel}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#2E2622] leading-relaxed">
                    {item.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(item.id)}
                  aria-label="Hapus dari favorit"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#9A8C84] hover:text-[#B55252] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
