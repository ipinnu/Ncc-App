import { create } from 'zustand';
import { getBooks, getVerses, getDailyVerse } from '@services/bibleApi';
import type { BibleBook, BibleVerse } from '@types/index';
import type { TranslationKey } from '@constants/config';

interface BibleState {
  books: BibleBook[];
  currentBook: BibleBook | null;
  currentChapterNumber: number;
  currentVerses: BibleVerse[];
  selectedTranslation: TranslationKey;
  dailyVerse: BibleVerse | null;
  highlightedVerseIds: Set<string>;
  readAlongActive: boolean;
  readAlongVerse: string | null;
  readAlongReaderCount: number;
  isLoading: boolean;
  // Actions
  loadBooks: () => Promise<void>;
  setBook: (book: BibleBook) => void;
  setChapter: (chapter: number) => void;
  loadVerses: () => Promise<void>;
  setTranslation: (t: TranslationKey) => void;
  loadDailyVerse: () => Promise<void>;
  toggleHighlight: (verseId: string) => void;
  setReadAlong: (active: boolean) => void;
  syncReadAlongVerse: (verseId: string, count: number) => void;
}

export const useBibleStore = create<BibleState>((set, get) => ({
  books: [],
  currentBook: null,
  currentChapterNumber: 1,
  currentVerses: [],
  selectedTranslation: 'NIV',
  dailyVerse: null,
  highlightedVerseIds: new Set(),
  readAlongActive: false,
  readAlongVerse: null,
  readAlongReaderCount: 0,
  isLoading: false,

  loadBooks: async () => {
    set({ isLoading: true });
    const books = await getBooks(get().selectedTranslation);
    set({ books, isLoading: false });
    if (!get().currentBook && books.length > 0) {
      set({ currentBook: books[0] });
    }
  },

  setBook: (book) => set({ currentBook: book, currentChapterNumber: 1 }),

  setChapter: (chapter) => set({ currentChapterNumber: chapter }),

  loadVerses: async () => {
    const { currentBook, currentChapterNumber, selectedTranslation } = get();
    if (!currentBook) return;
    set({ isLoading: true });
    const chapterId = `${currentBook.id}.${currentChapterNumber}`;
    const verses = await getVerses(selectedTranslation, chapterId);
    set({ currentVerses: verses, isLoading: false });
  },

  setTranslation: (t) => {
    set({ selectedTranslation: t, books: [] });
    get().loadBooks();
  },

  loadDailyVerse: async () => {
    const verse = await getDailyVerse(get().selectedTranslation);
    set({ dailyVerse: verse });
  },

  toggleHighlight: (verseId) => {
    const ids = new Set(get().highlightedVerseIds);
    if (ids.has(verseId)) ids.delete(verseId);
    else ids.add(verseId);
    set({ highlightedVerseIds: ids });
  },

  setReadAlong: (active) => set({ readAlongActive: active }),

  syncReadAlongVerse: (verseId, count) =>
    set({ readAlongVerse: verseId, readAlongReaderCount: count }),
}));
