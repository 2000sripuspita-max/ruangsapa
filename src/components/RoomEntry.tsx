import React, { useState } from 'react';
import { ArrowRight, KeyRound, Shuffle } from 'lucide-react';
import { FriendSession } from '../types';
import { TwinMascot } from './TwinMascot';

interface RoomEntryProps {
  initialSession?: FriendSession | null;
  onJoinRoom: (session: FriendSession) => void;
  onBrandTap?: () => void;
}

function generateRandomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export const RoomEntry: React.FC<RoomEntryProps> = ({
  initialSession,
  onJoinRoom,
  onBrandTap,
}) => {
  const [namaTeman, setNamaTeman] = useState(initialSession?.namaTeman ?? '');
  const [roomCode, setRoomCode] = useState(initialSession?.roomCode ?? '');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCodeChange = (val: string) => {
    const cleaned = val.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4);
    setRoomCode(cleaned);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = namaTeman.trim();
    const cleanCode = roomCode.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

    if (cleanName.length < 2) {
      setErrorMsg('Isi nama panggilanmu minimal 2 huruf dulu ya.');
      return;
    }

    if (cleanCode.length !== 4) {
      setErrorMsg('Kode Ruang Rahasia harus tepat 4 angka atau huruf (contoh: 2804 atau KOP1).');
      return;
    }

    onJoinRoom({
      namaTeman: cleanName,
      roomCode: cleanCode,
    });
  };

  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#2E2622] flex items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-lg bg-[#FFFDF9] border border-[#E6DDD0] rounded-3xl p-6 sm:p-9 shadow-sm space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <button
            type="button"
            onClick={onBrandTap}
            className="text-xs font-medium tracking-wide text-[#8A7B73] cursor-pointer select-none"
          >
            Ruang Privat Teman · RuangSapa
          </button>

          <TwinMascot
            expression="happy"
            size="sm"
            interactiveHint="Karakter penyambut di ruang privat"
          />

          <div className="space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622] [text-wrap:balance]">
              Bikin ruang obrolan privatmu dulu yuk
            </h1>
            <p className="text-sm text-[#5C4F48] leading-relaxed">
              Isi nama panggilan sama kode rahasia 4 karakter buatanmu sendiri, biar semua curhatan, jawaban Deep Talk, dan balasanku ke kamu tetap privat dan nggak kecampur sama teman lain.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="friend-name" className="block text-sm font-semibold text-[#2E2622] mb-1.5">
              Nama Panggilanmu
            </label>
            <input
              id="friend-name"
              type="text"
              required
              maxLength={32}
              value={namaTeman}
              onChange={(e) => {
                setNamaTeman(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Misal: Raka, Nadia, Budi..."
              className="w-full min-h-[46px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-2.5 text-sm sm:text-[15px] text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40 focus:border-[#D96B6B]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="room-code" className="text-sm font-semibold text-[#2E2622] inline-flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-[#D96B6B]" />
                <span>Kode Ruang Rahasia (4 angka/huruf)</span>
              </label>
              <button
                type="button"
                onClick={() => handleCodeChange(generateRandomCode())}
                className="text-xs font-medium text-[#688F7A] hover:text-[#456B57] inline-flex items-center gap-1 cursor-pointer py-1"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Acak Kode</span>
              </button>
            </div>
            <input
              id="room-code"
              type="text"
              required
              maxLength={4}
              value={roomCode}
              onChange={(e) => handleCodeChange(e.target.value)}
              placeholder="Contoh: A12B atau 0909"
              className="w-full min-h-[46px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-2.5 text-base font-mono tracking-[0.2em] uppercase text-[#2E2622] placeholder:tracking-normal placeholder:font-sans placeholder:normal-case placeholder:text-sm placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40 focus:border-[#D96B6B]"
            />
            <p className="text-xs text-[#8A7B73] mt-1.5">
              Data ini tersimpan di browsermu supaya nanti nggak perlu ketik ulang. Simpan kode ini baik-baik ya!
            </p>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-[#B55252]" role="alert">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-[#D96B6B] hover:bg-[#C75A5A] active:scale-[0.98] text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <span>Masuk ke Ruang Privatku</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </main>
  );
};
