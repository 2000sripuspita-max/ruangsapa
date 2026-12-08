import React, { useState } from 'react';
import { ArrowRight, MailOpen } from 'lucide-react';
import { TwinMascot } from './TwinMascot';

interface WelcomeDoorProps {
  onEnter: () => void;
  onBrandTap?: () => void;
}

export const WelcomeDoor: React.FC<WelcomeDoorProps> = ({ onEnter, onBrandTap }) => {
  const [letterOpened, setLetterOpened] = useState(false);

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#2E2622] flex items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-2xl bg-[#FFFDF9] border border-[#E6DDD0] rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <button
            type="button"
            onClick={onBrandTap}
            className="text-xs font-medium tracking-wide text-[#8A7B73] mb-3 cursor-pointer select-none"
          >
            Ketuk Pintu Dulu · RuangSapa
          </button>

          <TwinMascot
            expression={letterOpened ? 'happy' : 'shy-letter'}
            size="lg"
            onClick={() => setLetterOpened(true)}
            interactiveHint="Klik untuk menyapa aku yang lagi cengengesan malu"
          />

          <div className="mt-5 max-w-xl">
            <div className="inline-block bg-[#F7F1E8] border border-[#E6DDD0] rounded-2xl px-5 py-3 mb-5">
              <p className="font-display text-lg sm:text-xl font-medium text-[#2E2622]">
                &ldquo;Hai! Maaf banget ya baru muncul lagi setelah ngilang kayak ditelan bumi 😅&rdquo;
              </p>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622] tracking-tight mb-4 [text-wrap:balance]">
              Ngobrol santai lagi yuk, tanpa rasa canggung.
            </h1>

            <p className="text-[15px] sm:text-base leading-relaxed text-[#5C4F48] mb-4">
              Aku ngaku salah banget kemarin sempat hilang kabar lama dari pergaulan online.
              Makasih banyak ya kamu masih mau buka pesan ini! Aku bikin versi virtual diriku ini
              supaya kita bisa nyambung lagi, mau protes, cerita kabar terbaru, atau sekadar ketawa bareng.
            </p>

            {letterOpened ? (
              <div className="bg-[#FAF6F0] border border-[#E6DDD0] rounded-2xl p-4 mb-6 text-left transition-opacity duration-200">
                <p className="text-sm leading-relaxed text-[#4E423C]">
                  Di dalam ada pojok curhat buat numpahin unek-unekmu, kartu deep talk santai,
                  kolom wishlist bareng, tombol tos virtual &amp; es teh, sampai stok jokes bapak-bapak
                  kalau kamu lagi gabut. Semua catatanmu di sini aman tersimpan di browser kamu sendiri.
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLetterOpened(true)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#D96B6B] hover:text-[#BE5555] mb-6 min-h-[44px] px-3 py-2 rounded-xl transition-colors cursor-pointer"
              >
                <MailOpen className="w-4 h-4" />
                <span>Intip isi suratnya dulu</span>
              </button>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onEnter}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3 bg-[#D96B6B] hover:bg-[#C75A5A] active:scale-[0.98] text-white font-semibold text-sm sm:text-base rounded-2xl inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-sm"
              >
                <span>Oke dimaafin, lanjut!</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
