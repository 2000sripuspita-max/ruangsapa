import React, { useEffect, useState } from 'react';
import {
  CloudRain,
  Coffee,
  Eye,
  HeartHandshake,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Smile,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { JOKES_BAPAK_BAPAK, WARM_HUG_REACTIONS } from '../data/companionData';
import { CompanionModeId, TwinExpression } from '../types';
import { rainAudio } from '../utils/rainAudio';

interface CompanionModesProps {
  activeMode: CompanionModeId;
  onChangeMode: (mode: CompanionModeId) => void;
  onTwinReact: (expression: TwinExpression, message: string) => void;
  onSendWarmHug?: () => void;
}

const SUPPORT_NOTES = [
  'Nggak apa-apa banget kalau hari ini terasa berat. Kamu nggak harus selalu tampil oke kok, aku siap nemenin dan dengerin kalau kamu mau cerita.',
  'Tarik napas pelan ya. Masalah hari ini nggak menentukan nilai dirimu—kamu udah berusaha sejauh ini dan itu layak diapresiasi.',
  'Kalau kepala lagi penuh banget, rehat bentar yuk. Minum air, jauhkan layar sejenak, nanti kita lanjut lagi pelan-pelan.',
  'Mau diam aja atau cerita panjang lebar, aku tetap di sini. Sebagai teman, aku selalu doain yang terbaik buat kamu.',
];

export const CompanionModes: React.FC<CompanionModesProps> = ({
  activeMode,
  onChangeMode,
  onTwinReact,
  onSendWarmHug,
}) => {
  // Pomodoro state
  const [timerKind, setTimerKind] = useState<'focus' | 'break'>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Ambient rain state
  const [rainOn, setRainOn] = useState(false);
  const [rainVolume, setRainVolume] = useState(0.4);

  // Jokes Bapak-Bapak state
  const [jokeIndex, setJokeIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Breathing & Hug comfort state
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<
    'Tarik napas pelan...' | 'Tahan sebentar...' | 'Hembuskan perlahan...'
  >('Tarik napas pelan...');
  const [supportIdx, setSupportIdx] = useState(0);
  const [warmHugIdx, setWarmHugIdx] = useState(0);

  // Pomodoro tick
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          const nextKind = timerKind === 'focus' ? 'break' : 'focus';
          onTwinReact(
            'tos',
            timerKind === 'focus'
              ? 'Sesi fokus kelar! Tos dulu ✋ Yuk istirahat 5 menit, jangan lupa minum air!'
              : 'Istirahat selesai! Siap lanjut nugas atau kerja sesi berikutnya?'
          );
          setTimerKind(nextKind);
          return nextKind === 'focus' ? 25 * 60 : 5 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, timerKind, onTwinReact]);

  // Breathing cycle
  useEffect(() => {
    if (!breathingActive) return;
    let step = 0;
    const cycle = () => {
      step = (step + 1) % 3;
      if (step === 0) setBreathPhase('Tarik napas pelan...');
      if (step === 1) setBreathPhase('Tahan sebentar...');
      if (step === 2) setBreathPhase('Hembuskan perlahan...');
    };
    setBreathPhase('Tarik napas pelan...');
    const id = setInterval(cycle, 3500);
    return () => clearInterval(id);
  }, [breathingActive]);

  useEffect(() => {
    return () => {
      rainAudio.stop();
    };
  }, []);

  const handleModeSwitch = (mode: CompanionModeId) => {
    onChangeMode(mode);
    if (mode === 'nugas') {
      onTwinReact(
        'focus',
        'Mode Nugas/Kerja aktif! Nih aku udah pasang muka serius pake kacamata biar kamu ikutan fokus!'
      );
    } else if (mode === 'gabut') {
      onTwinReact(
        'playful',
        'Mode Gabut aktif! Siapin mental ya, aku punya stok jokes bapak-bapak receh level maksimal!'
      );
    } else if (mode === 'peluk-hangat') {
      const msg = WARM_HUG_REACTIONS[warmHugIdx % WARM_HUG_REACTIONS.length];
      onTwinReact('hug', msg);
    } else {
      onTwinReact(
        'cozy-night',
        'Sini duduk santai dulu. Kalau lagi butuh teman buat nenangin pikiran, aku di sini kok.'
      );
    }
  };

  const toggleRain = () => {
    if (rainOn) {
      rainAudio.stop();
      setRainOn(false);
    } else {
      const ok = rainAudio.start(rainVolume);
      if (ok) {
        setRainOn(true);
        onTwinReact(
          activeMode === 'peluk-hangat' ? 'hug' : 'focus',
          'Suara hujan lembut dinyalain biar suasana terasa lebih adem dan tenang.'
        );
      }
    }
  };

  const handleVolumeChange = (val: number) => {
    setRainVolume(val);
    rainAudio.setVolume(val);
  };

  const switchTimerKind = (kind: 'focus' | 'break') => {
    setIsRunning(false);
    setTimerKind(kind);
    setSecondsLeft(kind === 'focus' ? 25 * 60 : 5 * 60);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(timerKind === 'focus' ? 25 * 60 : 5 * 60);
  };

  const handleRandomJoke = () => {
    setShowAnswer(false);
    let nextIdx = jokeIndex;
    while (nextIdx === jokeIndex) {
      nextIdx = Math.floor(Math.random() * JOKES_BAPAK_BAPAK.length);
    }
    setJokeIndex(nextIdx);
    onTwinReact('playful', 'Tebak dulu nih, jangan langsung ngintip jawabannya!');
  };

  const handleAnotherWarmHug = () => {
    const nextIdx = (warmHugIdx + 1) % WARM_HUG_REACTIONS.length;
    setWarmHugIdx(nextIdx);
    onSendWarmHug?.();
    onTwinReact('hug', WARM_HUG_REACTIONS[nextIdx]);
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const currentJoke = JOKES_BAPAK_BAPAK[jokeIndex % JOKES_BAPAK_BAPAK.length];

  return (
    <section aria-labelledby="temenin-heading" className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#8A7B73] mb-1">
          05 · &ldquo;Temenin Aku Dong&rdquo;
        </p>
        <h2 id="temenin-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
          Ubah mode avatarku sesuai situasi kamu
        </h2>
        <p className="text-sm sm:text-[15px] text-[#5C4F48] mt-1.5 leading-relaxed">
          Mau ditemenin fokus nugas, ketawa bareng jokes bapak-bapak pas gabut, atau butuh peluk hangat pas lagi susah dan banyak masalah—tinggal pilih!
        </p>
      </div>

      {/* Mode Switcher (4 Modes) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-[#F2EBE1] rounded-2xl">
        <button
          type="button"
          onClick={() => handleModeSwitch('nugas')}
          className={`min-h-[48px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMode === 'nugas'
              ? 'bg-[#FFFDF9] text-[#2E2622] shadow-xs'
              : 'text-[#6B5E57] hover:text-[#2E2622]'
          }`}
        >
          <Coffee className="w-4 h-4 text-[#688F7A] shrink-0" />
          <span className="truncate">Nugas/Kerja</span>
        </button>

        <button
          type="button"
          onClick={() => handleModeSwitch('gabut')}
          className={`min-h-[48px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMode === 'gabut'
              ? 'bg-[#FFFDF9] text-[#2E2622] shadow-xs'
              : 'text-[#6B5E57] hover:text-[#2E2622]'
          }`}
        >
          <Smile className="w-4 h-4 text-[#D96B6B] shrink-0" />
          <span className="truncate">Gabut (Jokes)</span>
        </button>

        <button
          type="button"
          onClick={() => handleModeSwitch('butuh-teman')}
          className={`min-h-[48px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMode === 'butuh-teman'
              ? 'bg-[#FFFDF9] text-[#2E2622] shadow-xs'
              : 'text-[#6B5E57] hover:text-[#2E2622]'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-[#6B5E57] shrink-0" />
          <span className="truncate">Butuh Teman</span>
        </button>

        <button
          type="button"
          onClick={() => handleModeSwitch('peluk-hangat')}
          className={`min-h-[48px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMode === 'peluk-hangat'
              ? 'bg-[#FFFDF9] text-[#2E2622] shadow-xs'
              : 'text-[#6B5E57] hover:text-[#2E2622]'
          }`}
        >
          <HeartHandshake className="w-4 h-4 text-[#C97B63] shrink-0" />
          <span className="truncate">Peluk Hangat</span>
        </button>
      </div>

      {/* Mode 1: Nugas / Kerja */}
      {activeMode === 'nugas' && (
        <div className="space-y-4">
          <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 bg-[#FAF6F0] p-1 rounded-xl border border-[#E6DDD0]">
                <button
                  type="button"
                  onClick={() => switchTimerKind('focus')}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    timerKind === 'focus'
                      ? 'bg-[#688F7A] text-white'
                      : 'text-[#5C4F48] hover:text-[#2E2622]'
                  }`}
                >
                  Fokus 25m
                </button>
                <button
                  type="button"
                  onClick={() => switchTimerKind('break')}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    timerKind === 'break'
                      ? 'bg-[#688F7A] text-white'
                      : 'text-[#5C4F48] hover:text-[#2E2622]'
                  }`}
                >
                  Istirahat 5m
                </button>
              </div>
              <span className="text-xs text-[#8A7B73]">
                {isRunning ? 'Aku ikut serius nugas bareng kamu' : 'Timer Pomodoro siap'}
              </span>
            </div>

            <div className="text-center py-4">
              <p className="font-mono text-5xl sm:text-6xl font-semibold tracking-tight text-[#2E2622] tabular-nums">
                {formattedTime}
              </p>
              <p className="text-sm text-[#6B5E57] mt-2">
                {timerKind === 'focus'
                  ? 'Beresin satu per satu ya, aku jagain dari sebelah!'
                  : 'Rehat 5 menit dulu, minum air dan jauhkan mata dari layar.'}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#688F7A] hover:bg-[#577B68] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isRunning ? 'Jeda Timer' : 'Mulai Fokus'}</span>
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#F2EBE1] hover:bg-[#E7DDD0] text-[#2E2622] text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#2E2622] inline-flex items-center gap-2">
                <CloudRain className="w-4 h-4 text-[#688F7A]" />
                <span>Suara Hujan Ambient</span>
              </p>
              <p className="text-xs text-[#6B5E57]">
                Bikin suasana nugas atau kerja terasa lebih tenang.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {rainOn && (
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-[#6B5E57]" />
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.05"
                    aria-label="Volume suara hujan"
                    value={rainVolume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    className="w-24 accent-[#688F7A] cursor-pointer"
                  />
                </div>
              )}
              <button
                type="button"
                onClick={toggleRain}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  rainOn
                    ? 'bg-[#688F7A] text-white'
                    : 'bg-[#FAF6F0] border border-[#E6DDD0] text-[#2E2622] hover:bg-[#F2EBE1]'
                }`}
              >
                {rainOn ? <VolumeX className="w-4 h-4" /> : <CloudRain className="w-4 h-4" />}
                <span>{rainOn ? 'Matikan Hujan' : 'Putar Hujan'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Gabut (Jokes Bapak-Bapak) */}
      {activeMode === 'gabut' && (
        <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#8A7B73]">
            <span>Stok Jokes Bapak-Bapak</span>
            <span className="tabular-nums">
              Joke {(jokeIndex % JOKES_BAPAK_BAPAK.length) + 1} / {JOKES_BAPAK_BAPAK.length}
            </span>
          </div>

          <div className="bg-[#FAF6F0] border border-[#EFE7DB] rounded-2xl p-5 space-y-3">
            <p className="font-display text-xl font-semibold text-[#2E2622] leading-snug">
              {currentJoke.setup}
            </p>
            {showAnswer && (
              <div className="pt-3 border-t border-[#E6DDD0] space-y-1.5">
                <p className="text-base font-semibold text-[#D96B6B]">
                  {currentJoke.punchline}
                </p>
                <p className="text-xs text-[#6B5E57]">{currentJoke.reaction}</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setShowAnswer(true);
                onTwinReact('playful', currentJoke.reaction);
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>{showAnswer ? 'Jawaban Terbuka' : 'Lihat Jawaban'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowAnswer(false);
                setJokeIndex((prev) => (prev + 1) % JOKES_BAPAK_BAPAK.length);
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F2EBE1] hover:bg-[#E7DDD0] text-[#2E2622] text-sm font-medium transition-colors cursor-pointer"
            >
              Joke Berikutnya
            </button>

            <button
              type="button"
              onClick={handleRandomJoke}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E6DDD0] hover:bg-[#FAF6F0] text-[#5C4F48] text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>Acak Joke</span>
            </button>
          </div>
        </div>
      )}

      {/* Mode 3: Butuh Teman */}
      {activeMode === 'butuh-teman' && (
        <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-6 space-y-6">
          <div className="bg-[#FAF6F0] border border-[#EFE7DB] rounded-2xl p-5 space-y-3">
            <p className="text-xs font-medium text-[#8A7B73]">
              Dukungan dari Sahabatmu
            </p>
            <p className="font-display text-lg sm:text-xl text-[#2E2622] leading-relaxed">
              &ldquo;{SUPPORT_NOTES[supportIdx % SUPPORT_NOTES.length]}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSupportIdx((i) => (i + 1) % SUPPORT_NOTES.length)}
              className="text-xs font-semibold text-[#D96B6B] hover:text-[#BE5555] cursor-pointer py-1"
            >
              Baca pesan penenang lainnya →
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#EFE7DB]">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-display text-lg font-semibold text-[#2E2622]">
                Jeda Napas Sebentar
              </h3>
              <p className="text-sm text-[#5C4F48]">
                {breathingActive
                  ? breathPhase
                  : 'Kalau pikiran lagi ruwet banget, ikutin ritme napas pelan bareng aku bentar.'}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setBreathingActive((b) => !b)}
                className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  breathingActive
                    ? 'bg-[#688F7A] text-white'
                    : 'bg-[#F2EBE1] text-[#2E2622] hover:bg-[#E7DDD0]'
                }`}
              >
                {breathingActive ? 'Selesai' : 'Mulai Atur Napas'}
              </button>

              <button
                type="button"
                onClick={toggleRain}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  rainOn
                    ? 'bg-[#688F7A] text-white'
                    : 'border border-[#E6DDD0] text-[#5C4F48] hover:bg-[#FAF6F0]'
                }`}
              >
                <CloudRain className="w-4 h-4" />
                <span>{rainOn ? 'Hujan Aktif' : 'Suara Hujan'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mode 4: Peluk Hangat (Saat Lagi Susah / Dalam Masalah) */}
      {activeMode === 'peluk-hangat' && (
        <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-6 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#B55252]">
              Mode Peluk Hangat · Saat Lagi Susah atau Banyak Masalah
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#2E2622]">
              Kamu nggak harus nanggung semuanya sendirian
            </h3>
            <p className="text-sm text-[#5C4F48] leading-relaxed">
              Kalau lagi menghadapi masalah yang bikin hati atau pikiran sesak, duduk sebentar di sini ya. Pelan-pelan aja, semuanya bakal kita hadapin satu per satu.
            </p>
          </div>

          <div className="bg-[#FAF6F0] border border-[#EFE7DB] rounded-2xl p-5 space-y-3">
            <p className="font-display text-lg sm:text-xl text-[#2E2622] leading-relaxed">
              &ldquo;{WARM_HUG_REACTIONS[warmHugIdx % WARM_HUG_REACTIONS.length]}&rdquo;
            </p>
            <p className="text-xs text-[#786A62]">
              Kalau kamu mau cerita masalahnya langsung lewat WhatsApp, tinggal buka tab Curhat ya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleAnotherWarmHug}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#C97B63] hover:bg-[#B46952] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Kirim Peluk Hangat Lagi 🫂</span>
            </button>

            <button
              type="button"
              onClick={() => setBreathingActive((b) => !b)}
              className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                breathingActive
                  ? 'bg-[#688F7A] text-white'
                  : 'bg-[#F2EBE1] text-[#2E2622] hover:bg-[#E7DDD0]'
              }`}
            >
              {breathingActive ? breathPhase : 'Tenangkan Napas'}
            </button>

            <button
              type="button"
              onClick={toggleRain}
              className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                rainOn
                  ? 'bg-[#688F7A] text-white'
                  : 'border border-[#E6DDD0] text-[#5C4F48] hover:bg-[#FAF6F0]'
              }`}
            >
              <CloudRain className="w-4 h-4" />
              <span>{rainOn ? 'Hujan Aktif' : 'Suara Hujan'}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
