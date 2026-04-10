import axios from 'axios';
import { config, type TranslationKey } from '@constants/config';
import type { BibleBook, BibleChapter, BibleVerse } from '@types/index';
import { mockBibleBooks, mockVerses, mockDailyVerse } from '@/mock/data';

const IS_MOCK = !config.bibleApi.key || config.bibleApi.key.includes('your-api');

const client = axios.create({
  baseURL: config.bibleApi.baseUrl,
  headers: { 'api-key': config.bibleApi.key },
});

const getBibleId = (translation: TranslationKey): string =>
  config.bibleApi.bibles[translation];

// ─── Books ───────────────────────────────────────────────────────────────────

export const getBooks = async (translation: TranslationKey): Promise<BibleBook[]> => {
  if (IS_MOCK) return mockBibleBooks;
  const { data } = await client.get(`/bibles/${getBibleId(translation)}/books`);
  return data.data.map((b: any) => ({
    id: b.id,
    name: b.name,
    nameLong: b.nameLong,
    chapters: 0,
  }));
};

// ─── Chapters ────────────────────────────────────────────────────────────────

export const getChapters = async (translation: TranslationKey, bookId: string) => {
  const { data } = await client.get(
    `/bibles/${getBibleId(translation)}/books/${bookId}/chapters`,
  );
  return data.data;
};

// ─── Chapter with verses ─────────────────────────────────────────────────────

export const getChapter = async (
  translation: TranslationKey,
  chapterId: string,
): Promise<BibleChapter> => {
  const { data } = await client.get(
    `/bibles/${getBibleId(translation)}/chapters/${chapterId}`,
    { params: { 'content-type': 'text', 'include-verse-numbers': true } },
  );
  return data.data;
};

export const getVerses = async (
  translation: TranslationKey,
  chapterId: string,
): Promise<BibleVerse[]> => {
  if (IS_MOCK) return mockVerses.filter((v) => v.chapterId === chapterId || chapterId.startsWith('GEN')) ;
  const { data } = await client.get(
    `/bibles/${getBibleId(translation)}/chapters/${chapterId}/verses`,
  );
  return data.data;
};

// ─── Single verse ─────────────────────────────────────────────────────────────

export const getVerse = async (
  translation: TranslationKey,
  verseId: string,
): Promise<BibleVerse> => {
  if (IS_MOCK) return mockDailyVerse;
  const { data } = await client.get(
    `/bibles/${getBibleId(translation)}/verses/${verseId}`,
    { params: { 'content-type': 'text', 'include-titles': false } },
  );
  return data.data;
};

// ─── Random daily verse (picks from Psalms/Proverbs) ────────────────────────

const DAILY_VERSE_POOL = [
  'PSA.23.1',   'PSA.46.1',  'PSA.121.1',  'PSA.1.1',
  'PRO.3.5',    'PRO.4.23',  'JER.29.11',  'PHI.4.13',
  'ROM.8.28',   'ISA.40.31', 'MAT.6.33',   'JHN.3.16',
  'PSA.34.18',  'ISA.41.10', 'HEB.11.1',   '2CO.5.7',
];

export const getDailyVerse = async (
  translation: TranslationKey = 'NIV',
): Promise<BibleVerse> => {
  if (IS_MOCK) return mockDailyVerse;
  const idx = new Date().getDate() % DAILY_VERSE_POOL.length;
  return getVerse(translation, DAILY_VERSE_POOL[idx]);
};

// ─── Search ──────────────────────────────────────────────────────────────────

export const searchBible = async (
  translation: TranslationKey,
  query: string,
  limit = 20,
) => {
  const { data } = await client.get(`/bibles/${getBibleId(translation)}/search`, {
    params: { query, limit },
  });
  return data.data;
};
