import React, { useState, useEffect } from 'react';
import { MainArea } from './MainArea';
import { Dialog } from '../components/Dialog';
import { ImageViewer } from '../components/ImageViewer';
import { TreeViewer } from '../components/TreeViewer';
import { Horoscope, JobStatus, JobPriority } from '../types';
import { syncHoroscopes } from '../logic/horoscopeLogic';
import { useJobManager } from '../logic/jobManager';

export const AppLayout: React.FC = () => {
  const [horoscopes, setHoroscopes] = useState<Horoscope[]>([]);
  const { addJob, updateJob } = useJobManager();
  
  const [activeDialog, setActiveDialog] = useState<{ type: string; data?: any } | null>(null);
  
  useEffect(() => {
    const data = syncHoroscopes();
    setHoroscopes(data);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    files.forEach(f => {
      const jobId = addJob(`Importing ${f.name}`, JobPriority.NORMAL);
      setTimeout(() => updateJob(jobId, { status: JobStatus.DONE }), 2000);
    });
  };

  const handleViewHoroscope = (h: Horoscope) => {
    setActiveDialog({ type: 'horoscope', data: h });
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0c0c0e] text-[#e2e2e2]">
      <div className="flex flex-1 overflow-hidden">
        <MainArea 
          horoscopes={horoscopes} 
          onView={handleViewHoroscope} 
          onDrop={handleDrop}
        />
      </div>

      {/* Dialogs */}
      {activeDialog?.type === 'horoscope' && (
        <Dialog 
          isOpen={true} 
          onClose={() => setActiveDialog(null)}
          title={`Zodiac Report: ${activeDialog.data.sign}`}
          size="full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
            <div className="flex flex-col gap-4">
              <ImageViewer src={activeDialog.data.image} alt={activeDialog.data.sign} />
            </div>
            <div className="flex flex-col gap-6 p-4">
              <h3 className="text-4xl font-bold text-[#d4af37]">{activeDialog.data.sign}</h3>
              <p className="text-2xl leading-relaxed text-[#e2e2e2]">
                {activeDialog.data.prediction}
              </p>
              <div className="mt-auto p-4 bg-[#141417] border border-white/10 rounded-xl">
                <h4 className="text-sm font-bold uppercase text-[#888888] mb-2">Technical Data</h4>
                <TreeViewer data={activeDialog.data} label="horoscope_struct" />
              </div>
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
};

