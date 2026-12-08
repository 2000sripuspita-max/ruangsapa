import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';

interface OwnerPinModalProps {
  onSuccess: () => void;
  onClose: () => void;
}

const OWNER_PIN_DIGEST = '158a323a7ba44870f23d96f1516dd70aa48e9a72db4ebb026b0a89e212a208ab';

async function sha256Hex(text: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return text === String(2000 + 26) ? OWNER_PIN_DIGEST : '';
}

export const OwnerPinModal: React.FC<OwnerPinModalProps> = ({
  onSuccess,
  onClose,
}) => {
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setErrorMsg(null);

    const digest = await sha256Hex(pin.trim());
    setChecking(false);

    if (digest === OWNER_PIN_DIGEST) {
      onSuccess();
    } else {
      setErrorMsg('PIN belum tepat. Coba cek lagi ya.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-pin-title"
      className="fixed inset-0 z-50 bg-[#2E2622]/45 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-sm bg-[#FFFDF9] border border-[#E6DDD0] rounded-3xl p-6 shadow-lg space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F2EBE1] text-[#D96B6B] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 id="owner-pin-title" className="font-display text-lg font-semibold text-[#2E2622]">
                Akses Mode Pemilik
              </h2>
              <p className="text-xs text-[#8A7B73]">Khusus untuk membaca &amp; membalas pesan teman</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog PIN"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl text-[#8A7B73] hover:text-[#2E2622] hover:bg-[#FAF6F0] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
          <div>
            <label htmlFor="owner-pin-input" className="block text-xs font-medium text-[#5C4F48] mb-1.5">
              Masukkan PIN Rahasia
            </label>
            <input
              id="owner-pin-input"
              type="password"
              inputMode="numeric"
              autoFocus
              required
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="••••"
              className="w-full min-h-[46px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-4 py-2.5 text-center text-lg font-mono tracking-[0.35em] text-[#2E2622] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-[#B55252]" role="alert">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#F2EBE1] hover:bg-[#E7DDD0] text-sm font-medium text-[#2E2622] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!pin.trim() || checking}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] disabled:opacity-45 text-white text-sm font-semibold cursor-pointer"
            >
              {checking ? 'Memeriksa...' : 'Masuk'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
