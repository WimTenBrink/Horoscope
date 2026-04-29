import React from 'react';
import { 
  Play, Pause, AlertCircle, CheckCircle2, 
  Clock, Cpu, Database 
} from 'lucide-react';
import { Job, JobStatus } from '../types';
import { cn } from '../logic/utils';

interface StatusBarProps {
  jobs: Job[];
  isPaused: boolean;
  onTogglePause: () => void;
  statusText: string;
  thinking: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  jobs,
  isPaused,
  onTogglePause,
  statusText,
  thinking
}) => {
  const pending = jobs.filter(j => j.status === JobStatus.PENDING).length;
  const running = jobs.filter(j => j.status === JobStatus.RUNNING).length;
  const done = jobs.filter(j => j.status === JobStatus.DONE).length;
  const failed = jobs.filter(j => j.status === JobStatus.FAILED).length;

  return (
    <div className="h-10 bg-[#0c0c0e] border-t border-white/10 flex items-center justify-between px-10 text-[10px] font-sans uppercase tracking-[0.2em] select-none text-[#888888]">
      {/* Left: Job Counters */}
      <div className="flex items-center gap-6">
        <button
          onClick={onTogglePause}
          className={cn(
            "flex items-center gap-2 transition-colors hover:text-[#d4af37]",
            isPaused ? "text-yellow-500" : "text-[#888888]"
          )}
        >
          {isPaused ? <Play size={10} /> : <Pause size={10} />}
          {isPaused ? "Paused" : "Active"}
        </button>

        <div className="flex items-center gap-6 opacity-60">
          <div className="flex items-center gap-1.5 text-yellow-500/80">
            <Clock size={10} /> <span>{pending}</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-400/80">
            <RefreshCw size={10} /> <span>{running}</span>
          </div>
          <div className="flex items-center gap-1.5 text-green-500/80">
            <CheckCircle2 size={10} /> <span>{done}</span>
          </div>
          <div className="flex items-center gap-1.5 text-red-500/80">
            <AlertCircle size={10} /> <span>{failed}</span>
          </div>
        </div>
      </div>

      {/* Center: AI Status */}
      <div className="flex-1 px-8 text-center truncate italic font-serif normal-case tracking-normal lowercase opacity-40">
        vault sync: {statusText.toLowerCase()} • logic: "{thinking.toLowerCase()}"
      </div>

      {/* Right: Resources */}
      <div className="flex items-center gap-6 opacity-30">
        <div className="flex items-center gap-1.5">
          <Cpu size={10} />
          <span>7%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Database size={10} />
          <span>256MB</span>
        </div>
        <div className="text-[9px] border border-white/10 px-2 py-0.5 rounded-sm">
          MCMXCIX - MMXXIV
        </div>
      </div>
    </div>
  );
};

const RefreshCw = ({ size, className }: { size: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
);
