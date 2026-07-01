import { ExternalLink, Edit2, Trash2, Video, Code2, MessageCircle, Users, Camera, Globe } from 'lucide-react';
import type { Bookmark } from '../types';

interface BookmarkCardProps {
  bookmark: Bookmark;
  onEdit: (bookmark: Bookmark) => void;
  onDelete: (id: string) => void;
}

export function BookmarkCard({ bookmark, onEdit, onDelete }: BookmarkCardProps) {
  const getPlatformIcon = () => {
    switch (bookmark.platform) {
      case 'youtube': return <Video className="w-4 h-4 text-red-500" />;
      case 'github': return <Code2 className="w-4 h-4 text-gray-200" />;
      case 'twitter': return <MessageCircle className="w-4 h-4 text-blue-400" />;
      case 'facebook': return <Users className="w-4 h-4 text-blue-600" />;
      case 'instagram': return <Camera className="w-4 h-4 text-pink-500" />;
      default: return <Globe className="w-4 h-4 text-gray-400" />;
    }
  };

  const fallbackImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop";

  return (
    <div className="group relative flex flex-col bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
      <a 
        href={bookmark.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block aspect-video overflow-hidden relative"
      >
        <img 
          src={bookmark.imageUrl || fallbackImage} 
          alt={bookmark.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = fallbackImage;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60" />
        <div className="absolute bottom-3 right-3 p-2 bg-slate-900/80 backdrop-blur rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ExternalLink className="w-4 h-4 text-white" />
        </div>
      </a>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-slate-100 line-clamp-2 leading-tight">
            {bookmark.title}
          </h3>
          <div className="flex-shrink-0 p-1.5 bg-slate-700/30 rounded-lg">
            {getPlatformIcon()}
          </div>
        </div>
        
        <div className="mt-auto pt-4 flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={() => onEdit(bookmark)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            title="Edit bookmark"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(bookmark.id)}
            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
            title="Delete bookmark"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
