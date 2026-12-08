import React, { useEffect, useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Headphones,
  Music2,
  Pause,
  Play,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { FavoriteSong, MusicPlatform, TwinExpression } from '../types';
import { lofiAudio } from '../utils/rainAudio';

interface MusicFavoritesProps {
  songs: FavoriteSong[];
  onAddSong: (song: FavoriteSong) => void;
  onDeleteSong: (id: string) => void;
  onTwinReact: (expression: TwinExpression, message: string) => void;
}

interface ParsedMusicLink {
  platform: MusicPlatform;
  normalizedUrl: string;
  embedUrl: string | null;
}

function parseMusicLink(rawInput: string): ParsedMusicLink | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Support spotify:track:ID URIs
  if (trimmed.startsWith('spotify:')) {
    const parts = trimmed.split(':');
    if (parts.length >= 3 && ['track', 'album', 'playlist', 'episode'].includes(parts[1])) {
      const kind = parts[1];
      const id = parts[2];
      return {
        platform: 'spotify',
        normalizedUrl: `https://open.spotify.com/${kind}/${encodeURIComponent(id)}`,
        embedUrl: `https://open.spotify.com/embed/${kind}/${encodeURIComponent(id)}?utm_source=generator`,
      };
    }
  }

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    return null;
  }

  const host = url.hostname.toLowerCase();

  // Direct audio files (.mp3, .wav, .ogg, .m4a, .aac)
  if (/\.(mp3|wav|ogg|m4a|aac)(\?.*)?$/i.test(url.pathname)) {
    return {
      platform: 'audio',
      normalizedUrl: url.toString(),
      embedUrl: url.toString(),
    };
  }

  // Spotify URLs
  if (host === 'open.spotify.com' || host.endsWith('.spotify.com')) {
    const parts = url.pathname.split('/').filter(Boolean);
    const typeIdx = parts.findIndex((p) =>
      ['track', 'album', 'playlist', 'episode', 'show'].includes(p)
    );
    if (typeIdx !== -1 && parts[typeIdx + 1]) {
      const kind = parts[typeIdx];
      const id = parts[typeIdx + 1];
      return {
        platform: 'spotify',
        normalizedUrl: url.toString(),
        embedUrl: `https://open.spotify.com/embed/${kind}/${encodeURIComponent(id)}?utm_source=generator`,
      };
    }
    return {
      platform: 'spotify',
      normalizedUrl: url.toString(),
      embedUrl: null,
    };
  }

  // YouTube Music & YouTube URLs
  if (
    host === 'music.youtube.com' ||
    host === 'www.youtube.com' ||
    host === 'youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'youtu.be'
  ) {
    let videoId: string | null = null;
    const listId = url.searchParams.get('list');

    if (host === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0] ?? null;
    } else if (url.pathname === '/watch') {
      videoId = url.searchParams.get('v');
    } else if (url.pathname.startsWith('/shorts/')) {
      videoId = url.pathname.split('/')[2] ?? null;
    } else if (url.pathname.startsWith('/live/')) {
      videoId = url.pathname.split('/')[2] ?? null;
    } else if (url.pathname.startsWith('/embed/')) {
      videoId = url.pathname.split('/')[2] ?? null;
    }

    let embedUrl: string | null = null;
    if (videoId) {
      embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    } else if (listId) {
      embedUrl = `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(listId)}&autoplay=1`;
    }

    return {
      platform: 'youtube-music',
      normalizedUrl: url.toString(),
      embedUrl,
    };
  }

  return null;
}

export const MusicFavorites: React.FC<MusicFavoritesProps> = ({
  songs,
  onAddSong,
  onDeleteSong,
  onTwinReact,
}) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [activeSongId, setActiveSongId] = useState<string | null>(songs[0]?.id ?? null);
  const [playTick, setPlayTick] = useState(0);
  const [isLofiPlaying, setIsLofiPlaying] = useState(false);

  // Session-only uploaded local audio files (object URLs)
  const [localSongs, setLocalSongs] = useState<FavoriteSong[]>([]);

  useEffect(() => {
    return () => {
      lofiAudio.stop();
    };
  }, []);

  const allSongs = [...localSongs, ...songs];
  const activeSong = allSongs.find((s) => s.id === activeSongId) ?? allSongs[0] ?? null;

  const handleToggleLofi = () => {
    if (isLofiPlaying) {
      lofiAudio.stop();
      setIsLofiPlaying(false);
    } else {
      const ok = lofiAudio.start(0.5);
      if (ok) {
        setIsLofiPlaying(true);
        onTwinReact(
          'cozy-night',
          'Musik santai RuangSapa diputar! Enak nih buat nemenin baca atau santai sebentar.'
        );
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!title.trim() || !urlInput.trim()) {
      setErrorMsg('Isi judul lagu dan tempel link Spotify, YouTube Music, atau file MP3 dulu ya.');
      return;
    }

    const parsed = parseMusicLink(urlInput);
    if (!parsed) {
      setErrorMsg(
        'Link belum dikenali. Gunakan link dari open.spotify.com, music.youtube.com, youtube.com, youtu.be, atau link .mp3.'
      );
      return;
    }

    const newSong: FavoriteSong = {
      id: `song-${Date.now()}`,
      platform: parsed.platform,
      title: title.trim(),
      artist: artist.trim() || 'Artis Favorit',
      url: parsed.normalizedUrl,
      embedUrl: parsed.embedUrl,
      note: note.trim(),
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    if (isLofiPlaying) {
      lofiAudio.stop();
      setIsLofiPlaying(false);
    }

    onAddSong(newSong);
    setActiveSongId(newSong.id);
    setPlayTick((t) => t + 1);
    setTitle('');
    setArtist('');
    setUrlInput('');
    setNote('');

    onTwinReact(
      'happy',
      `Wih "${newSong.title}" langsung siap diputar! Asik banget selera musikmu.`
    );
  };

  const handleLocalFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');

    const localSong: FavoriteSong = {
      id: `local-${Date.now()}`,
      platform: 'local-file',
      title: cleanName,
      artist: 'File Audio Perangkat',
      url: objectUrl,
      embedUrl: objectUrl,
      note: 'Diputar langsung dari file audio perangkatmu.',
      createdAt: 'Sesi ini',
    };

    if (isLofiPlaying) {
      lofiAudio.stop();
      setIsLofiPlaying(false);
    }

    setLocalSongs((prev) => [localSong, ...prev]);
    setActiveSongId(localSong.id);
    setPlayTick((t) => t + 1);
    onTwinReact('happy', `File "${cleanName}" langsung diputar! Enak nih dengerin bareng.`);
    e.target.value = '';
  };

  const handlePlaySong = (song: FavoriteSong) => {
    if (isLofiPlaying) {
      lofiAudio.stop();
      setIsLofiPlaying(false);
    }
    setActiveSongId(song.id);
    setPlayTick((t) => t + 1);
    onTwinReact('happy', `Sedang memutar "${song.title}"! Nikmati lagunya ya.`);
  };

  const handleRemoveSong = (song: FavoriteSong) => {
    if (song.platform === 'local-file') {
      URL.revokeObjectURL(song.url);
      setLocalSongs((prev) => prev.filter((s) => s.id !== song.id));
    } else {
      onDeleteSong(song.id);
    }
    if (activeSongId === song.id) {
      setActiveSongId(null);
    }
  };

  const getPlatformLabel = (p: MusicPlatform) => {
    if (p === 'spotify') return 'Spotify';
    if (p === 'youtube-music') return 'YouTube Music';
    if (p === 'local-file') return 'Audio Perangkat';
    return 'Audio URL';
  };

  return (
    <section aria-labelledby="musik-heading" className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#8A7B73] mb-1">
          06 · Musik Favorit RuangSapa
        </p>
        <h2 id="musik-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#2E2622]">
          Putar &amp; simpan lagu andalanmu di sini
        </h2>
        <p className="text-sm sm:text-[15px] text-[#5C4F48] mt-1.5 leading-relaxed">
          Tambahkan lagu dari Spotify, YouTube Music, link MP3, atau file musik di perangkatmu untuk langsung diputar dan didengarkan di aplikasi.
        </p>
      </div>

      {/* Built-in Instant Cozy Lo-Fi Player */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
              isLofiPlaying ? 'bg-[#688F7A] text-white' : 'bg-[#F2EBE1] text-[#5C4F48]'
            }`}
          >
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#2E2622]">
              Musik Santai Bawaan RuangSapa
            </p>
            <p className="text-xs text-[#6B5E57]">
              Instrumen hangat untuk langsung didengarkan meski belum menambahkan link lagu.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleLofi}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isLofiPlaying
              ? 'bg-[#688F7A] text-white'
              : 'bg-[#F2EBE1] hover:bg-[#E7DDD0] text-[#2E2622]'
          }`}
        >
          {isLofiPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{isLofiPlaying ? 'Hentikan Musik' : 'Putar Musik Santai'}</span>
        </button>
      </div>

      {/* Active Song Player */}
      {activeSong && (
        <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#D96B6B] text-white flex items-center justify-center shrink-0">
                <Disc3 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#8A7B73]">
                  Sedang Diputar · {getPlatformLabel(activeSong.platform)}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#2E2622] truncate">
                  {activeSong.title} — {activeSong.artist}
                </h3>
              </div>
            </div>

            {activeSong.platform !== 'local-file' && (
              <a
                href={activeSong.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-[#E6DDD0] hover:bg-[#FAF6F0] text-xs font-medium text-[#2E2622] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>Buka di {getPlatformLabel(activeSong.platform)}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Native Audio Player for MP3/Local File */}
          {(activeSong.platform === 'audio' || activeSong.platform === 'local-file') && (
            <div className="rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] p-3">
              <audio
                key={`${activeSong.id}-${playTick}`}
                controls
                autoPlay
                src={activeSong.url}
                className="w-full"
              >
                Browser kamu belum mendukung pemutar audio ini.
              </audio>
            </div>
          )}

          {/* Embedded Iframe Player for Spotify / YouTube Music */}
          {(activeSong.platform === 'spotify' || activeSong.platform === 'youtube-music') &&
            (activeSong.embedUrl ? (
              <div className="space-y-2">
                <div className="rounded-xl overflow-hidden bg-[#FAF6F0] border border-[#E6DDD0]">
                  <iframe
                    key={`${activeSong.id}-${playTick}`}
                    title={`Pemutar ${activeSong.title}`}
                    src={activeSong.embedUrl}
                    width="100%"
                    height={activeSong.platform === 'spotify' ? '152' : '240'}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="block w-full border-0"
                  />
                </div>
                {activeSong.platform === 'spotify' && (
                  <p className="text-xs text-[#8A7B73]">
                    Klik tombol Play di kotak pemutar di atas untuk mendengarkan (jika belum login Spotify di browser, pemutar memutar cuplikan 30 detik—gunakan tombol Buka di Spotify untuk lagu penuh).
                  </p>
                )}
              </div>
            ) : (
              <div className="rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] p-4 text-sm text-[#5C4F48]">
                Link ini belum mendukung pemutar tanam langsung. Klik tombol &ldquo;Buka di {getPlatformLabel(activeSong.platform)}&rdquo; di atas untuk memutarnya.
              </div>
            ))}

          {activeSong.note && (
            <p className="text-sm text-[#5C4F48] italic">
              &ldquo;{activeSong.note}&rdquo;
            </p>
          )}
        </div>
      )}

      {/* Add Song Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#2E2622]">
            Tambah Lagu Baru
          </h3>
          <label className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#F2EBE1] hover:bg-[#E7DDD0] text-xs font-medium text-[#2E2622] inline-flex items-center gap-1.5 transition-colors cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Putar File MP3 dari HP/PC</span>
            <input
              type="file"
              accept="audio/*"
              onChange={handleLocalFilePick}
              className="sr-only"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="song-title" className="block text-xs font-medium text-[#5C4F48] mb-1">
              Judul lagu / playlist
            </label>
            <input
              id="song-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Misal: Lantas / Nanti Kita Seperti Ini"
              className="w-full min-h-[44px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-3.5 py-2 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
            />
          </div>

          <div>
            <label htmlFor="song-artist" className="block text-xs font-medium text-[#5C4F48] mb-1">
              Penyanyi / Artis (opsional)
            </label>
            <input
              id="song-artist"
              type="text"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="Misal: Juicy Luicy / Batas Senja"
              className="w-full min-h-[44px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-3.5 py-2 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
            />
          </div>
        </div>

        <div>
          <label htmlFor="song-url" className="block text-xs font-medium text-[#5C4F48] mb-1">
            Tempel link Spotify, YouTube Music, atau URL MP3
          </label>
          <input
            id="song-url"
            type="text"
            required
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://open.spotify.com/track/... atau https://music.youtube.com/watch?v=..."
            className="w-full min-h-[44px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-3.5 py-2 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
          />
        </div>

        <div>
          <label htmlFor="song-note" className="block text-xs font-medium text-[#5C4F48] mb-1">
            Catatan singkat (opsional)
          </label>
          <input
            id="song-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Misal: Lagu andalan pas lagi nugas malam"
            className="w-full min-h-[44px] rounded-xl bg-[#FAF6F0] border border-[#E6DDD0] px-3.5 py-2 text-sm text-[#2E2622] placeholder:text-[#9A8C84] focus:outline-none focus:ring-2 focus:ring-[#D96B6B]/40"
          />
        </div>

        {errorMsg && (
          <p className="text-xs font-medium text-[#B55252]" role="alert">
            {errorMsg}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D96B6B] hover:bg-[#C75A5A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah &amp; Putar Lagu</span>
          </button>
        </div>
      </form>

      {/* Song List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-[#2E2622]">
            Daftar Lagu Tersimpan
          </h3>
          <span className="text-xs text-[#8A7B73] tabular-nums">
            {allSongs.length} lagu
          </span>
        </div>

        {allSongs.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-dashed border-[#DFD5C7] rounded-2xl p-6 text-center space-y-2">
            <Music2 className="w-6 h-6 text-[#9A8C84] mx-auto" />
            <p className="text-sm text-[#786A62]">
              Belum ada lagu yang ditambahin. Tempel link Spotify/YouTube Music atau pilih file MP3 di atas untuk memutar lagumu!
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {allSongs.map((song) => {
              const isSelected = activeSong?.id === song.id;
              return (
                <div
                  key={song.id}
                  className={`bg-[#FFFDF9] border rounded-2xl p-4 flex items-center justify-between gap-3 transition-colors ${
                    isSelected ? 'border-[#D96B6B]/60' : 'border-[#E6DDD0]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handlePlaySong(song)}
                    className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#D96B6B] text-white'
                          : 'bg-[#F2EBE1] text-[#5C4F48]'
                      }`}
                    >
                      <Play className="w-4 h-4 fill-current" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-[15px] font-semibold text-[#2E2622] truncate">
                        {song.title}
                      </p>
                      <p className="text-xs text-[#8A7B73] truncate">
                        {song.artist} · {getPlatformLabel(song.platform)} · {song.createdAt}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handlePlaySong(song)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#F9EAE6] text-[#B55252]'
                          : 'bg-[#FAF6F0] hover:bg-[#F2EBE1] text-[#2E2622]'
                      }`}
                    >
                      {isSelected ? 'Sedang Dipilih' : 'Putar'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRemoveSong(song)}
                      aria-label={`Hapus ${song.title}`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#9A8C84] hover:text-[#B55252] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
