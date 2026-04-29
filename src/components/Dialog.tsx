import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check } from 'lucide-react';
import { cn } from '../logic/utils';

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'standard' | 'large' | 'full';
  nested?: boolean;
}

export const Dialog: React.FC<DialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  children,
  footer,
  size = 'standard',
  nested = false,
}) => {
  const widthClass = nested ? 'w-[90vw] h-[90vh]' : (size === 'full' ? 'w-[95vw] h-[95vh]' : 'w-[80vw] max-h-[85vh]');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className={cn(
              "bg-[#0a0a0c] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-none overflow-hidden flex flex-col relative z-10 font-serif",
              widthClass
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-10 py-6 border-b border-white/10 bg-[#0c0c0e]">
              <h2 className="text-3xl font-black italic tracking-tighter text-[#d4af37] uppercase">{title}</h2>
              <div className="flex items-center gap-6">
                {onConfirm && (
                  <button
                    onClick={onConfirm}
                    className="p-1 hover:text-green-500 transition-colors text-[#888888]"
                    title="Confirm"
                  >
                    <Check size={32} />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1 hover:text-red-500 transition-colors text-[#888888]"
                  title="Cancel"
                >
                  <X size={32} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-auto p-12 custom-scrollbar text-[#e2e2e2]">
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="px-10 py-6 border-t border-white/10 bg-[#0c0c0e]">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
