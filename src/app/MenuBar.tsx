import React, { useState } from 'react';
import { Logo } from '../ui/Logo';
import { 
  File, Edit, Settings, HelpCircle, 
  Upload, Download, Trash2, 
   Scissors, Copy, Clipboard,
  HelpCircle as HelpIcon,
  Info, Code
} from 'lucide-react';
import { cn } from '../logic/utils';

interface MenuBarProps {
  onAction: (action: string) => void;
}

export const MenuBar: React.FC<MenuBarProps> = ({ onAction }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const menus = [
    {
      id: 'file',
      label: 'File',
      items: [
        { id: 'load', label: 'Load', icon: <Upload size={16} /> },
        { id: 'save', label: 'Save', icon: <Download size={16} /> },
        { id: 'clear', label: 'Clear', icon: <Trash2 size={16} /> },
      ]
    },
    {
      id: 'edit',
      label: 'Edit',
      items: [
        { id: 'cut', label: 'Cut', icon: <Scissors size={16} /> },
        { id: 'copy', label: 'Copy', icon: <Copy size={16} /> },
        { id: 'paste', label: 'Paste', icon: <Clipboard size={16} /> },
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      items: [
        { id: 'apikey', label: 'API Key', icon: <Settings size={16} /> },
      ]
    },
    {
      id: 'help',
      label: 'Help',
      items: [
        { id: 'help_manual', label: 'Manual', icon: <HelpIcon size={16} /> },
        { id: 'help_sys', label: 'System Instructions', icon: <Info size={16} /> },
        { id: 'help_code', label: 'Code Overview', icon: <Code size={16} /> },
      ]
    }
  ];

  return (
    <div className="flex items-center bg-[#0c0c0e] border-b border-white/10 px-6 py-2 select-none z-40">
      {menus.map(menu => (
        <div key={menu.id} className="relative">
          <button
            className={cn(
              "px-5 py-2 hover:text-[#d4af37] rounded-md transition-colors label-sans",
              activeMenu === menu.id ? "text-[#d4af37]" : "text-[#888888]"
            )}
            onClick={() => setActiveMenu(activeMenu === menu.id ? null : menu.id)}
          >
            {menu.label}
          </button>
          
          {activeMenu === menu.id && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setActiveMenu(null)} />
              <div className="absolute top-full left-0 mt-3 w-64 bg-[#141417] border border-white/10 rounded shadow-2xl py-3 z-50">
                {menu.items.map(item => (
                  <button
                    key={item.id}
                    className="w-full flex items-center gap-4 px-6 py-2.5 hover:bg-white/5 text-[#e2e2e2] transition-colors label-sans !text-[11px] normal-case"
                    onClick={() => {
                      onAction(item.id);
                      setActiveMenu(null);
                    }}
                  >
                    <span className="text-[#d4af37]">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};
