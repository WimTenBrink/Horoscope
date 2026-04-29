import React from 'react';
import { Logo } from '../ui/Logo';

export const Header: React.FC = () => {
  return (
    <div className="h-24 bg-[#0c0c0e] border-b border-white/10 flex items-center px-10 gap-6 select-none">
      <Logo className="w-12 h-12 text-[#d4af37]" />
      <div className="flex flex-col">
        <h1 className="text-5xl font-black italic tracking-tighter uppercase text-[#d4af37]">
          The Celestial <span className="text-[#e2e2e2]">Gazette</span>
        </h1>
        <div className="label-sans opacity-60 mt-0.5">
          Daily Divinations & Absurdist Ephemera
        </div>
      </div>
      <div className="ml-auto text-right">
        <div className="text-2xl font-light italic text-[#e2e2e2]">
          {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
        </div>
        <div className="flex items-center justify-end gap-2 mt-1">
          <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
          <div className="label-sans opacity-40 italic !text-[9px]">Vault Synced • Local Stored</div>
        </div>
      </div>
    </div>
  );
};
