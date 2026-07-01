import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Category, Bookmark } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  );
}

interface CategoryFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (category: Omit<Category, 'id'>) => void;
  onDelete?: () => void;
  initialData?: Category;
}

export function CategoryForm({ isOpen, onClose, onSubmit, onDelete, initialData }: CategoryFormProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [icon, setIcon] = useState('hash');

  useEffect(() => {
    if (initialData && isOpen) {
      setName(initialData.name);
      setColor(initialData.color || '#3b82f6');
      setIcon(initialData.icon || 'hash');
    } else if (isOpen) {
      setName('');
      setColor('#3b82f6');
      setIcon('hash');
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), color, icon });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Category' : 'New Category'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="e.g. Design Inspiration"
          />
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={color}
                onChange={e => setColor(e.target.value)}
                className="w-10 h-10 rounded cursor-pointer bg-slate-950 border-0 p-0"
              />
              <span className="text-slate-400 font-mono text-sm">{color}</span>
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Icon</label>
            <select
              value={icon}
              onChange={e => setIcon(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all appearance-none"
            >
              <option value="hash">Hash</option>
              <option value="code">Code</option>
              <option value="chef-hat">Food</option>
              <option value="film">Entertainment</option>
            </select>
          </div>
        </div>
        <div className="pt-4 flex gap-3">
          {initialData && onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="px-4 py-2.5 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl font-medium transition-colors"
            >
              Delete
            </button>
          )}
          <div className="flex-1"></div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-primary hover:bg-blue-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-primary/25"
          >
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
}

interface BookmarkFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (bookmark: Omit<Bookmark, 'id' | 'platform'>) => void;
  categories: Category[];
  initialCategoryId?: string | null;
  initialData?: Bookmark;
}

export function BookmarkForm({ isOpen, onClose, onSubmit, categories, initialCategoryId, initialData }: BookmarkFormProps) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [categoryId, setCategoryId] = useState('');

  useEffect(() => {
    if (initialData && isOpen) {
      setTitle(initialData.title);
      setUrl(initialData.url);
      setImageUrl(initialData.imageUrl);
      setCategoryId(initialData.categoryId);
    } else if (isOpen) {
      setTitle('');
      setUrl('');
      setImageUrl('');
      setCategoryId(initialCategoryId || (categories.length > 0 ? categories[0].id : ''));
    }
  }, [initialData, isOpen, initialCategoryId, categories]);

  const handleUrlBlur = () => {
    if (!url) return;
    
    // Auto-fill logic for Youtube
    if ((url.includes('youtube.com') || url.includes('youtu.be')) && !title) {
      // Basic attempt, in a real app might fetch meta tags, but here we just leave title blank or set a generic one
      setTitle('YouTube Video');
    }
    
    if ((url.includes('youtube.com') || url.includes('youtu.be')) && !imageUrl) {
      // Try to extract video ID for thumbnail
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
      const match = url.match(regExp);
      if (match && match[2].length === 11) {
        setImageUrl(`https://img.youtube.com/vi/${match[2]}/maxresdefault.jpg`);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || !title.trim() || !categoryId) return;
    onSubmit({
      title: title.trim(),
      url: url.trim(),
      imageUrl: imageUrl.trim(),
      categoryId
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Bookmark' : 'New Bookmark'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">URL</label>
          <input
            type="url"
            required
            value={url}
            onChange={e => setUrl(e.target.value)}
            onBlur={handleUrlBlur}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="https://..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="Name of the bookmark"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Cover Image URL (Optional)</label>
          <input
            type="url"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="https://.../image.jpg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Category</label>
          <select
            required
            value={categoryId}
            onChange={e => setCategoryId(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all appearance-none"
          >
            <option value="" disabled>Select a category...</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        
        <div className="pt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!categoryId}
            className="px-6 py-2.5 bg-primary hover:bg-blue-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Bookmark
          </button>
        </div>
      </form>
    </Modal>
  );
}
