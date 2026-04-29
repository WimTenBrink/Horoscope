import React from 'react';
import { motion } from 'motion/react';
import { Horoscope } from '../types';
import { Eye, Copy, Download } from 'lucide-react';
import { copyToClipboard, downloadFile } from '../logic/utils';
import { Logo } from '../ui/Logo';

interface MainAreaProps {
  horoscopes: Horoscope[];
  onView: (h: Horoscope) => void;
  onDrop: (e: React.DragEvent) => void;
}

export const MainArea: React.FC<MainAreaProps> = ({ horoscopes, onView, onDrop }) => {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div 
      className="flex-1 bg-[#0c0c0e] p-12 overflow-auto custom-scrollbar relative"
      onDragOver={handleDragOver}
      onDrop={onDrop}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-white/10">
          {horoscopes.map((h, idx) => (
            <motion.div
              key={h.sign}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="border-r border-b border-white/10 p-8 hover:bg-white/[0.02] transition-all group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h4 className="label-sans text-[#d4af37] !text-base">{h.sign}</h4>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => onView(h)} className="text-[#888888] hover:text-[#d4af37] cursor-pointer"><Eye size={16} /></button>
                </div>
              </div>
              
              <div className="mb-6 opacity-30 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                <img src={h.image} alt={h.sign} className="w-16 h-16 object-contain" />
              </div>

              <p className="text-base leading-relaxed text-[#e2e2e2] opacity-70 group-hover:opacity-100 transition-opacity min-h-[4rem]">
                {h.prediction}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
