import { useState } from 'react';
import { useBookmarksStore } from './hooks/useBookmarksStore';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { CategoryForm, BookmarkForm } from './components/Forms';
import type { Category, Bookmark } from './types';

function App() {
  const {
    categories,
    bookmarks,
    addCategory,
    updateCategory,
    deleteCategory,
    addBookmark,
    updateBookmark,
    deleteBookmark
  } = useBookmarksStore();

  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<Category | undefined>();
  
  const [isBookmarkModalOpen, setIsBookmarkModalOpen] = useState(false);
  const [bookmarkToEdit, setBookmarkToEdit] = useState<Bookmark | undefined>();
  
  // Mobile sidebar toggle state
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Derived state
  const activeCategory = activeCategoryId 
    ? categories.find(c => c.id === activeCategoryId) || null 
    : null;

  const displayedBookmarks = activeCategoryId
    ? bookmarks.filter(b => b.categoryId === activeCategoryId)
    : bookmarks;

  // Handlers
  const handleOpenNewCategory = () => {
    setCategoryToEdit(undefined);
    setIsCategoryModalOpen(true);
  };

  const handleOpenEditCategory = (category: Category) => {
    setCategoryToEdit(category);
    setIsCategoryModalOpen(true);
  };

  const handleCategorySubmit = (categoryData: Omit<Category, 'id'>) => {
    if (categoryToEdit) {
      updateCategory(categoryToEdit.id, categoryData);
    } else {
      addCategory(categoryData);
    }
  };

  const handleCategoryDelete = () => {
    if (categoryToEdit) {
      deleteCategory(categoryToEdit.id);
      if (activeCategoryId === categoryToEdit.id) {
        setActiveCategoryId(null);
      }
      setIsCategoryModalOpen(false);
    }
  };

  const handleOpenNewBookmark = () => {
    setBookmarkToEdit(undefined);
    setIsBookmarkModalOpen(true);
  };

  const handleOpenEditBookmark = (bookmark: Bookmark) => {
    setBookmarkToEdit(bookmark);
    setIsBookmarkModalOpen(true);
  };

  const handleBookmarkSubmit = (bookmarkData: Omit<Bookmark, 'id' | 'platform'>) => {
    if (bookmarkToEdit) {
      updateBookmark(bookmarkToEdit.id, bookmarkData);
    } else {
      addBookmark(bookmarkData);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar - responsive behavior */}
      <div className={`
        fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar
          categories={categories}
          bookmarks={bookmarks}
          activeCategoryId={activeCategoryId}
          onSelectCategory={(id) => {
            setActiveCategoryId(id);
            setIsMobileSidebarOpen(false);
          }}
          onAddCategory={handleOpenNewCategory}
          onEditCategory={handleOpenEditCategory}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile menu button */}
        <button 
          onClick={() => setIsMobileSidebarOpen(true)}
          className="md:hidden absolute top-6 left-4 z-20 p-2 bg-slate-800 rounded-lg text-slate-300 border border-slate-700 shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Dashboard
          category={activeCategory}
          bookmarks={displayedBookmarks}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddBookmark={handleOpenNewBookmark}
          onEditBookmark={handleOpenEditBookmark}
          onDeleteBookmark={deleteBookmark}
        />
      </div>

      {/* Modals */}
      <CategoryForm
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        onSubmit={handleCategorySubmit}
        onDelete={categoryToEdit ? handleCategoryDelete : undefined}
        initialData={categoryToEdit}
      />

      <BookmarkForm
        isOpen={isBookmarkModalOpen}
        onClose={() => setIsBookmarkModalOpen(false)}
        onSubmit={handleBookmarkSubmit}
        categories={categories}
        initialCategoryId={activeCategoryId}
        initialData={bookmarkToEdit}
      />
    </div>
  );
}

export default App;
