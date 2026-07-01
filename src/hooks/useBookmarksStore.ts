import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Category, Bookmark } from '../types';

const STORAGE_KEY = 'universal-bookmarker-state';

const initialCategories: Category[] = [
  { id: '1', name: 'Tech & Coding', color: '#3b82f6', icon: 'code' },
  { id: '2', name: 'Cooking', color: '#ef4444', icon: 'chef-hat' },
  { id: '3', name: 'Entertainment', color: '#8b5cf6', icon: 'film' },
];

const initialBookmarks: Bookmark[] = [
  {
    id: '1',
    categoryId: '1',
    title: 'Fireship',
    url: 'https://youtube.com/c/Fireship',
    imageUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_k69nZ6l2L_03Nn_tV6l_s20_4wE7D-5oO2Pj3X4g=s160-c-k-c0x00ffffff-no-rj',
    platform: 'youtube'
  },
  {
    id: '2',
    categoryId: '1',
    title: 'React Documentation',
    url: 'https://react.dev',
    imageUrl: 'https://react.dev/favicon.ico',
    platform: 'generic'
  }
];

export function useBookmarksStore() {
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.categories || initialCategories;
      } catch (e) {
        return initialCategories;
      }
    }
    return initialCategories;
  });

  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.bookmarks || initialBookmarks;
      } catch (e) {
        return initialBookmarks;
      }
    }
    return initialBookmarks;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ categories, bookmarks }));
  }, [categories, bookmarks]);

  const detectPlatform = (url: string): string => {
    if (!url) return 'generic';
    const lowerUrl = url.toLowerCase();
    if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be')) return 'youtube';
    if (lowerUrl.includes('twitter.com') || lowerUrl.includes('x.com')) return 'twitter';
    if (lowerUrl.includes('github.com')) return 'github';
    if (lowerUrl.includes('facebook.com')) return 'facebook';
    if (lowerUrl.includes('instagram.com')) return 'instagram';
    return 'generic';
  };

  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory = { ...category, id: uuidv4() };
    setCategories(prev => [...prev, newCategory]);
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    // Also delete associated bookmarks
    setBookmarks(prev => prev.filter(b => b.categoryId !== id));
  };

  const addBookmark = (bookmark: Omit<Bookmark, 'id' | 'platform'>) => {
    const newBookmark: Bookmark = {
      ...bookmark,
      id: uuidv4(),
      platform: detectPlatform(bookmark.url)
    };
    setBookmarks(prev => [...prev, newBookmark]);
  };

  const updateBookmark = (id: string, updates: Partial<Bookmark>) => {
    setBookmarks(prev => prev.map(b => {
      if (b.id === id) {
        const updated = { ...b, ...updates };
        if (updates.url) {
          updated.platform = detectPlatform(updates.url);
        }
        return updated;
      }
      return b;
    }));
  };

  const deleteBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  };

  return {
    categories,
    bookmarks,
    addCategory,
    updateCategory,
    deleteCategory,
    addBookmark,
    updateBookmark,
    deleteBookmark,
    detectPlatform
  };
}
