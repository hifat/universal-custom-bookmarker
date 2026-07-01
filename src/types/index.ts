export interface Category {
  id: string;
  name: string;
  color?: string;
  icon?: string;
}

export interface Bookmark {
  id: string;
  categoryId: string;
  title: string;
  url: string;
  imageUrl: string;
  platform: string;
}

export interface BookmarksState {
  categories: Category[];
  bookmarks: Bookmark[];
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'platform'>) => void;
  updateBookmark: (id: string, bookmark: Partial<Bookmark>) => void;
  deleteBookmark: (id: string) => void;
}
