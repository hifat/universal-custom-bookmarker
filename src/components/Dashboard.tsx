import { Search, Plus } from 'lucide-react';
import type { Category, Bookmark } from '../types';
import { BookmarkCard } from './BookmarkCard';

interface DashboardProps {
  category: Category | null;
  bookmarks: Bookmark[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddBookmark: () => void;
  onEditBookmark: (bookmark: Bookmark) => void;
  onDeleteBookmark: (id: string) => void;
}

export function Dashboard({
  category,
  bookmarks,
  searchQuery,
  onSearchChange,
  onAddBookmark,
  onEditBookmark,
  onDeleteBookmark
}: DashboardProps) {
  
  const filteredBookmarks = bookmarks.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.url.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 h-full flex flex-col bg-slate-950">
      {/* Header / Search Bar */}
      <header className="h-20 border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl flex items-center justify-between px-8 gap-6 z-10">
        <div className="flex-1 max-w-2xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Search bookmarks by title or URL..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-full py-2.5 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
          />
        </div>
        
        <button
          onClick={onAddBookmark}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-blue-600 text-white rounded-full font-medium transition-colors shadow-lg shadow-primary/20 whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add Bookmark</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              {category ? category.name : 'All Bookmarks'}
            </h2>
            <p className="text-slate-400">
              {filteredBookmarks.length} {filteredBookmarks.length === 1 ? 'item' : 'items'}
            </p>
          </div>

          {filteredBookmarks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBookmarks.map(bookmark => (
                <BookmarkCard
                  key={bookmark.id}
                  bookmark={bookmark}
                  onEdit={onEditBookmark}
                  onDelete={onDeleteBookmark}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/20">
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-slate-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No bookmarks found</h3>
              <p className="text-slate-400 max-w-md">
                {searchQuery 
                  ? `No results match your search for "${searchQuery}". Try a different keyword.` 
                  : "It looks a bit empty here. Start by adding your first bookmark!"}
              </p>
              {!searchQuery && (
                <button
                  onClick={onAddBookmark}
                  className="mt-6 px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-colors"
                >
                  Add Bookmark
                </button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
