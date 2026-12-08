export type FeatureTabId =
  | 'curhat'
  | 'deeptalk'
  | 'nostalgia'
  | 'obrolan'
  | 'apresiasi'
  | 'temenin'
  | 'musik'
  | 'pengingat';

export interface FriendSession {
  namaTeman: string;
  roomCode: string;
}

export type InteraksiTopik = 'Curhat' | 'Deep Talk' | 'Wishlist';

export interface InteraksiRow {
  id: string;
  created_at?: string;
  room_code: string;
  nama_teman: string;
  topik: InteraksiTopik;
  pertanyaan: string;
  pesan_teman: string;
  balasan_aku: string | null;
}

export type TwinExpression =
  | 'shy-letter'
  | 'idle'
  | 'happy'
  | 'tos'
  | 'drink'
  | 'hug'
  | 'focus'
  | 'playful'
  | 'cozy-night';

export type CompanionModeId = 'nugas' | 'gabut' | 'butuh-teman' | 'peluk-hangat';

export type StickerId =
  | 'kesel'
  | 'kangen-mabar'
  | 'santai'
  | 'sibuk'
  | 'random';

export interface StickerOption {
  id: StickerId;
  label: string;
  replyFromTwin: string;
}

export interface CurhatEntry {
  id: string;
  sticker: StickerId;
  message: string;
  createdAt: string;
}

export type DeepTalkCategory =
  | 'semua'
  | 'hobi-tontonan'
  | 'keseharian'
  | 'pencapaian'
  | 'isi-pikiran'
  | 'random';

export interface DeepTalkCard {
  id: string;
  category: Exclude<DeepTalkCategory, 'semua'>;
  categoryLabel: string;
  question: string;
  followUpNote: string;
}

export interface NostalgiaEntry {
  id: string;
  title: string;
  story: string;
  createdAt: string;
}

export interface WishlistEntry {
  id: string;
  text: string;
  category: string;
  createdAt: string;
}

export interface AppreciationPoint {
  id: string;
  title: string;
  detail: string;
}

export interface JokeItem {
  id: string;
  setup: string;
  punchline: string;
  reaction: string;
}

export type ReminderCategory = 'semua' | 'kesehatan' | 'semangat' | 'receh' | 'tenang';

export interface ReminderMessage {
  id: string;
  category: Exclude<ReminderCategory, 'semua'>;
  categoryLabel: string;
  text: string;
  signatureNote: string;
  isCustom?: boolean;
}

export type MusicPlatform = 'spotify' | 'youtube-music' | 'audio' | 'local-file';

export interface FavoriteSong {
  id: string;
  platform: MusicPlatform;
  title: string;
  artist: string;
  url: string;
  embedUrl: string | null;
  note: string;
  createdAt: string;
}
