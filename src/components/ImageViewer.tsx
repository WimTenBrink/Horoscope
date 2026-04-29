import React, { useState, useRef, useEffect } from 'react';
import { Maximize, ZoomIn, Copy, Download, RefreshCw } from 'lucide-react';
import { copyToClipboard, downloadFile, cn } from '../logic/utils';

interface ImageViewerProps {
  src: string;
  alt?: string;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ src, alt = 'Image' }) => {
  const [zoom, setZoom] = useState(1); // 1 = Fit to window
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Default to fit
  useEffect(() => {
    fitToWindow();
  }, [src]);

  const fitToWindow = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const setZoom100 = () => {
    setZoom(2); // Assuming 2 is 100% for our scale
    setPosition({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.05 : 0.05;
    const nextZoom = Math.min(Math.max(0.05, zoom + delta), 10);
    // Round to nearest 0.05
    setZoom(Math.round(nextZoom * 20) / 20);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Convert to PNG and copy or download could be complex; for now simple download
  const handleDownload = () => downloadFile(src, 'image.png', 'image/png');

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] rounded-lg overflow-hidden border border-[#2f2f45]">
      <div className="flex items-center justify-between p-2 bg-[#161625] border-b border-[#2f2f45] z-10">
        <div className="flex items-center gap-4 px-2">
          <span className="text-xs text-[#a0a0c0] font-mono">Zoom: {Math.round(zoom * 50)}%</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={fitToWindow} className="p-2 hover:bg-[#2f2f45] rounded text-[#a0a0c0]" title="Fit to window">
            <Maximize size={18} />
          </button>
          <button onClick={setZoom100} className="p-2 hover:bg-[#2f2f45] rounded text-[#a0a0c0]" title="Zoom 100%">
            <ZoomIn size={18} />
          </button>
          <button onClick={handleDownload} className="p-2 hover:bg-[#2f2f45] rounded text-[#a0a0c0]" title="Download PNG">
            <Download size={18} />
          </button>
        </div>
      </div>
      <div
        ref={containerRef}
        className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          draggable={false}
          className="absolute transition-transform duration-75 select-none"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
            transformOrigin: 'center',
            maxWidth: '100%',
            maxHeight: '100%',
            top: '50%',
            left: '50%',
            marginTop: '-25%', // Roughly center
            marginLeft: '-50%',
          }}
        />
      </div>
    </div>
  );
};
