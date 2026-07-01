import { Plus, Hash, Code, ChefHat, Film, Settings, LayoutGrid } from 'lucide-react';
import type { Category, Bookmark } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  categories: Category[];
  bookmarks: Bookmark[];
  activeCategoryId: string | null;
  onSelectCategory: (id: string | null) => void;
  onAddCategory: () => void;
  onEditCategory: (category: Category) => void;
}

export function Sidebar({ 
  categories, 
  bookmarks, 
  activeCategoryId, 
  onSelectCategory,
  onAddCategory,
  onEditCategory
}: SidebarProps) {
  
  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'code': return <Code className="w-5 h-5" />;
      case 'chef-hat': return <ChefHat className="w-5 h-5" />;
      case 'film': return <Film className="w-5 h-5" />;
      default: return <Hash className="w-5 h-5" />;
    }
  };

  const getCategoryCount = (categoryId: string) => {
    return bookmarks.filter(b => b.categoryId === categoryId).length;
  };

  return (
    <div className="w-full md:w-72 h-full bg-slate-900/50 backdrop-blur-xl border-r border-slate-800 flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/20">
            <LayoutGrid className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Universal<br/>Bookmarks
          </h1>
        </div>

        <button 
          onClick={onAddCategory}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-all duration-200 border border-slate-700 hover:border-slate-600 font-medium"
        >
          <Plus className="w-4 h-4" />
          New Category
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-1 custom-scrollbar">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">
          Your Categories
        </div>
        
        <button
          onClick={() => onSelectCategory(null)}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group",
            activeCategoryId === null 
              ? "bg-primary/10 text-primary" 
              : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
          )}
        >
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-5 h-5" />
            <span className="font-medium">All Bookmarks</span>
          </div>
          <span className="text-xs py-0.5 px-2 rounded-full bg-slate-800 text-slate-400">
            {bookmarks.length}
          </span>
        </button>

        {categories.map(category => (
          <div key={category.id} className="relative group/item flex items-center">
            <button
              onClick={() => onSelectCategory(category.id)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200",
                activeCategoryId === category.id 
                  ? "bg-slate-800 text-white shadow-sm" 
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <div className="flex items-center gap-3">
                <div style={{ color: category.color || '#94a3b8' }}>
                  {getIcon(category.icon)}
                </div>
                <span className="font-medium truncate max-w-[120px]">{category.name}</span>
              </div>
              <span className="text-xs py-0.5 px-2 rounded-full bg-slate-800 text-slate-400 transition-colors group-hover:bg-slate-700">
                {getCategoryCount(category.id)}
              </span>
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEditCategory(category);
              }}
              className={cn(
                "absolute right-12 p-1.5 rounded-md text-slate-500 hover:text-white hover:bg-slate-700 transition-all duration-200 opacity-0 group-hover/item:opacity-100",
                activeCategoryId === category.id ? "opacity-100 right-14" : ""
              )}
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
