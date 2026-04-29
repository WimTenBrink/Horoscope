import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Download, FileText, FileDown } from 'lucide-react';
import { copyToClipboard, downloadFile } from '../logic/utils';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface MarkdownViewProps {
  content: string;
  filename?: string;
}

export const MarkdownView: React.FC<MarkdownViewProps> = ({ content, filename = 'document.md' }) => {
  const exportPDF = async () => {
    const element = document.getElementById('markdown-render-area');
    if (!element) return;
    
    try {
      const canvas = await html2canvas(element, {
        backgroundColor: '#161625',
        scale: 2,
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(filename.replace('.md', '.pdf'));
    } catch (err) {
      console.error('PDF Export failed:', err);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#161625] rounded-lg">
      <div className="flex items-center justify-end gap-2 p-2 border-b border-[#2f2f45]">
        <button
          onClick={() => copyToClipboard(content)}
          className="p-2 hover:bg-[#2f2f45] rounded-md transition-colors text-[#a0a0c0]"
          title="Copy Markdown"
        >
          <Copy size={20} />
        </button>
        <button
          onClick={() => downloadFile(content, filename, 'text/markdown')}
          className="p-2 hover:bg-[#2f2f45] rounded-md transition-colors text-[#a0a0c0]"
          title="Download Markdown"
        >
          <Download size={20} />
        </button>
        <button
          onClick={exportPDF}
          className="p-2 hover:bg-[#2f2f45] rounded-md transition-colors text-[#a0a0c0]"
          title="Export as PDF"
        >
          <FileDown size={20} />
        </button>
      </div>
      <div 
        id="markdown-render-area"
        className="flex-1 p-8 overflow-auto markdown-body custom-scrollbar text-[#e0e0f0]"
      >
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
};
