import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { NostalgiaEntry, TwinExpression, WishlistEntry } from '../types';

interface MemoryCapsuleProps {
  memories: NostalgiaEntry[];
  onAddMemory: (memory: NostalgiaEntry) => void;
  onDeleteMemory: (id: string) => void;
  wishes: WishlistEntry[];
  onAddWish: (wish: WishlistEntry) => void;
  onDeleteWish: (id: string) => void;
  onTwinReact: (expression: TwinExpression, message: string) => void;
}

const WISHLIST_TYPES = ['Mabar', 'Nobar Online', 'Ketemuan / Nongkrong', 'Ngobrol Voice', 'Lainnya'];

const MEMORY_IDEAS = [
  'Mabar sampe lupa waktu',
  'Ngobrol random di chat tengah malam',
  'Ketawa bareng gara-gara hal receh',
];

const WISHLIST_IDEAS = [
  'Mabar lagi minimal sekali minggu ini',
  'Nonton bareng online pas weekend',
  'Ketemuan ngopi kalau lagi satu kota',
];

export const MemoryCapsule: React.FC<MemoryCapsuleProps> = ({
  memories,
  onAddMemory,
  onDeleteMemory,
  wishes,
  onAddWish,
  onDeleteWish,
  onTwinReact,
}) => {
  const [memTitle, setMemTitle] = useState('');
  const [memStory, setMemStory] = useState('');

  const [wishText, setWishText] = useState('');
  const [wishCategory, setWishCategory] = useState(WISHLIST_TYPES[0]);

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memTitle.trim() || !memStory.trim()) return;
    const created: NostalgiaEntry = {
      id: `nostalgia-${Date.now()}`,
      title: memTitle.trim(),
      story: memStory.trim(),
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    onAddMemory(created);
    setMemTitle('');
    setMemStory('');
    onTwinReact('happy', `Wih "${created.title}"! Seru banget sih momen itu, makasih udah ngingetin!`);
  };

  const handleCreateWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishText.trim()) return;
    const created: WishlistEntry = {
      id: `wish-${Date.now()}`,
      text: wishText.trim(),
      category: wishCategory,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    onAddWish(created);
    setWishText('');
    onTwinReact('tos', `Wishlist "${created.category}" dicatat! Yuk jangan cuma jadi wacana ya!`);
  };

  return (
    <section aria-labelledby="nostalgia-heading" className="space-y-8">
      <div>
        <p className="text-xs font-medium text-[#8A7B73] mb-1">
          03 · Nostalgia &amp; Wishlist Bareng
        </p>
        <h2 id="nostalgia-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
          Momen berkesan &amp; rencana seru ke depan
        </h2>
        <p className="text-sm sm:text-[15px] text-[#5C4F48] mt-1.5 leading-relaxed">
          Karena tiap pertemanan punya ceritanya masing-masing, isi sendiri momen paling berkesan menurutmu dan wishlist seru kita nanti!
        </p>
      </div>

      {/* Hal paling berkesan dari pertemanan kita menurutmu */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#2E2622]">
            Hal paling berkesan dari pertemanan kita menurutmu
          </h3>
          <p className="text-sm text-[#5C4F48] mt-1">
            Ceritain singkat momen, inside joke, atau obrolan yang paling kamu ingat dari kita.
          </p>
        </div>

        {/* Quick Inspiration Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {MEMORY_IDEAS.map((idea) => (
            <button
              key={idea}
              type="button"
              onClick={() => setMemTitle(idea)}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#FAF6F0] border border-[#E6DDD0] hover:border-[#CBBCAF] text-xs text-[#5C4F48] transition-colors cursor-pointer"
            >
              + {idea}
            </button>
          ))}
        </div>

        <form onSubmit={handleCreateMemory} className="space-y-3">
          <div>
            <label htmlFor="mem-title" className="block text-xs font-medium text-[#5C4F48] mb-1">
              Judul momen / kejadian
            </label>
            <input
              id="mem-title"
              type="text"
              required
              value={memTitle}
              onChange={(e) => setMemTitle(e.target.value)}
              placeholder="Misal: Mabar pas weekend atau diskusi random tengah malam"
              className="w-full min-h-[44px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-2.5 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
            />
          </div>
          <div>
            <label htmlFor="mem-story" className="block text-xs font-medium text-[#5C4F48] mb-1">
              Kenapa momen ini berkesan?
            </label>
            <textarea
              id="mem-story"
              rows={2}
              required
              value={memStory}
              onChange={(e) => setMemStory(e.target.value)}
              placeholder="Tulis ceritanya versi kamu di sini..."
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-2.5 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!memTitle.trim() || !memStory.trim()}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Simpan Kenangan
            </button>
          </div>
        </form>

        <div className="divide-y divide-[#EFE7DB]">
          {memories.length === 0 ? (
            <p className="text-sm text-[#8A7B73] py-3">
              Belum ada kenangan yang ditulis. Isi momen pertama versi kamu di atas!
            </p>
          ) : (
            memories.map((item) => (
              <article
                key={item.id}
                className="py-3.5 flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A7B73]">
                    <span className="font-semibold text-[#B55252]">Kenangan</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.createdAt}</span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-[#2E2622]">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#5C4F48] leading-relaxed">
                    {item.story}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteMemory(item.id)}
                  aria-label="Hapus kenangan"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#9A8C84] hover:text-[#B55252] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </article>
            ))
          )}
        </div>
      </div>

      {/* Wishlist Kita */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#2E2622]">
            Wishlist Kita
          </h3>
          <p className="text-sm text-[#5C4F48] mt-1">
            Tulis rencana seru ke depannya—mau mabar, nonton bareng online, atau ketemuan kalau ada kesempatan!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {WISHLIST_IDEAS.map((idea) => (
            <button
              key={idea}
              type="button"
              onClick={() => setWishText(idea)}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#FAF6F0] border border-[#E6DDD0] hover:border-[#CBBCAF] text-xs text-[#5C4F48] transition-colors cursor-pointer"
            >
              + {idea}
            </button>
          ))}
        </div>

        <form onSubmit={handleCreateWish} className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {WISHLIST_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setWishCategory(type)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  wishCategory === type
                    ? 'bg-[#688F7A] text-white'
                    : 'bg-[#FAF6F0] border border-[#E6DDD0] text-[#5C4F48] hover:text-[#2E2622]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Tulis rencana seru bareng yang pengen diwujudin..."
              className="flex-1 min-h-[44px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-2.5 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
            />
            <button
              type="submit"
              disabled={!wishText.trim()}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#688F7A] hover:bg-[#577B68] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Tambah Wishlist
            </button>
          </div>
        </form>

        <div className="divide-y divide-[#EFE7DB]">
          {wishes.length === 0 ? (
            <p className="text-sm text-[#8A7B73] py-3">
              Wishlist masih kosong. Tambahin satu rencana biar nggak cuma jadi wacana!
            </p>
          ) : (
            wishes.map((wish) => (
              <div
                key={wish.id}
                className="py-3 flex items-start justify-between gap-3"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#8A7B73]">
                    <span className="font-semibold text-[#456B57]">{wish.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{wish.createdAt}</span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#2E2622] leading-relaxed">
                    {wish.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteWish(wish.id)}
                  aria-label="Hapus wishlist"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#9A8C84] hover:text-[#B55252] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
