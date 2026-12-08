import React, { useState } from 'react';
import { Coffee, Hand, HeartHandshake } from 'lucide-react';
import {
  APPRECIATION_POINTS,
  DRINK_REACTIONS,
  TOS_REACTIONS,
  WARM_HUG_REACTIONS,
} from '../data/companionData';
import { TwinExpression } from '../types';

interface AppreciationHugProps {
  tosCount: number;
  drinkCount: number;
  hugCount: number;
  onSendTos: () => void;
  onSendDrink: () => void;
  onSendWarmHug: () => void;
  onTwinReact: (expression: TwinExpression, message: string) => void;
}

export const AppreciationHug: React.FC<AppreciationHugProps> = ({
  tosCount,
  drinkCount,
  hugCount,
  onSendTos,
  onSendDrink,
  onSendWarmHug,
  onTwinReact,
}) => {
  const [lastActionFeedback, setLastActionFeedback] = useState<string>(
    'Pilih tombol di bawah buat tos jarak jauh, kirim minuman segar, atau ambil peluk hangat kalau lagi butuh dukungan!'
  );
  const [activeEffect, setActiveEffect] = useState<'tos' | 'drink' | 'hug' | null>(null);

  const handleTos = () => {
    onSendTos();
    const reply = TOS_REACTIONS[tosCount % TOS_REACTIONS.length];
    setLastActionFeedback(reply);
    setActiveEffect('tos');
    onTwinReact('tos', reply);
    setTimeout(() => setActiveEffect(null), 650);
  };

  const handleDrink = () => {
    onSendDrink();
    const reply = DRINK_REACTIONS[drinkCount % DRINK_REACTIONS.length];
    setLastActionFeedback(reply);
    setActiveEffect('drink');
    onTwinReact('drink', reply);
    setTimeout(() => setActiveEffect(null), 650);
  };

  const handleWarmHug = () => {
    onSendWarmHug();
    const reply = WARM_HUG_REACTIONS[hugCount % WARM_HUG_REACTIONS.length];
    setLastActionFeedback(reply);
    setActiveEffect('hug');
    onTwinReact('hug', reply);
    setTimeout(() => setActiveEffect(null), 650);
  };

  return (
    <section aria-labelledby="apresiasi-heading" className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#8A7B73] mb-1">
          04 · Ruang Apresiasi, Tos &amp; Peluk Hangat
        </p>
        <h2 id="apresiasi-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
          Hal-hal yang bikin aku bersyukur berteman sama kamu
        </h2>
        <p className="text-sm sm:text-[15px] text-[#5C4F48] mt-1.5 leading-relaxed">
          Serius deh, punya teman online yang asik dan tulus kayak kamu tuh bikin hari-hari terasa lebih seru—dan di saat berat pun kamu nggak sendirian.
        </p>
      </div>

      {/* Interactive Platonic Action Console */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A7B73]">
          <span>Interaksi Sahabat</span>
          <span className="tabular-nums">
            {tosCount} tos · {drinkCount} minuman · {hugCount} peluk hangat
          </span>
        </div>

        <div
          className={`rounded-2xl bg-[#FAF6F0] border border-[#EFE7DB] p-4 sm:p-5 transition-transform duration-200 ${
            activeEffect ? 'scale-[1.01]' : ''
          }`}
        >
          <p className="font-display text-base sm:text-lg text-[#2E2622] leading-relaxed">
            {lastActionFeedback}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={handleTos}
            className="min-h-[48px] px-4 py-3 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Hand className="w-4 h-4 shrink-0" />
            <span>Tos Virtual ✋</span>
          </button>

          <button
            type="button"
            onClick={handleDrink}
            className="min-h-[48px] px-4 py-3 rounded-xl bg-[#688F7A] hover:bg-[#577B68] active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Coffee className="w-4 h-4 shrink-0" />
            <span>Kopi / Es Teh 🧋</span>
          </button>

          <button
            type="button"
            onClick={handleWarmHug}
            className="min-h-[48px] px-4 py-3 rounded-xl bg-[#C97B63] hover:bg-[#B46952] active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>Peluk Hangat 🫂</span>
          </button>
        </div>
      </div>

      {/* Grateful Friendship List */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl divide-y divide-[#EFE7DB]">
        {APPRECIATION_POINTS.map((point, index) => (
          <div key={point.id} className="p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-medium text-[#8A7B73]">
              0{index + 1} · Alasan Bersyukur
            </p>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#2E2622]">
              {point.title}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#5C4F48] leading-relaxed">
              {point.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
