import React from 'react';
import { Eye, Trash2, Search, FileCode, ImageIcon, FileJson, FileText } from 'lucide-react';
import { cn } from '../logic/utils';

interface SidebarProps {
  title: string;
  items: string[];
  onView: (item: string) => void;
  onRemove: (item: string) => void;
  side: 'left' | 'right';
}

export const Sidebar: React.FC<SidebarProps> = ({ title, items, onView, onRemove, side }) => {
  const sortedItems = [...items].sort();

  const getIcon = (item: string) => {
    const ext = item.split('.').pop()?.toLowerCase();
    if (['png', 'jpg', 'jpeg', 'svg', 'gif'].includes(ext || '')) return <ImageIcon size={16} className="text-pink-400" />;
    if (['json'].includes(ext || '')) return <FileJson size={16} className="text-yellow-400" />;
    if (['xml'].includes(ext || '')) return <FileCode size={16} className="text-blue-400" />;
    if (['md'].includes(ext || '')) return <FileText size={16} className="text-green-400" />;
    return <FileText size={16} className="text-blue-200" />;
  };

  return (
    <div className={cn(
      "w-[20vw] bg-[#0c0c0e] border-white/10 flex flex-col select-none",
      side === 'left' ? "border-r" : "border-l"
    )}>
      <div className="p-6 border-b border-white/10 bg-[#141417] flex items-center justify-between">
        <h3 className="label-sans text-[#d4af37] !opacity-100">{title}</h3>
        <span className="label-sans !text-[9px] opacity-40">
          Index {items.length}
        </span>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar p-4">
        {sortedItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-[#888888] opacity-30 text-[10px] uppercase tracking-widest p-8 text-center">
            <Search size={24} className="mb-4 text-[#d4af37]" />
            No Records Found
          </div>
        ) : (
          <div className="space-y-2">
            {sortedItems.map((item, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-4 px-4 py-3 hover:bg-white/5 transition-all group border border-transparent hover:border-white/10"
              >
                <div className="flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity">
                  {getIcon(item)}
                </div>
                <span className="flex-1 text-[#e2e2e2] truncate font-light italic text-base" title={item}>
                  {item}
                </span>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => onView(item)}
                    className="p-1 hover:text-[#d4af37] text-[#888888]"
                    title="View"
                  >
                    <Eye size={16} />
                  </button>
                  <button 
                    onClick={() => onRemove(item)}
                    className="p-1 hover:text-red-400 text-[#888888]"
                    title="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
