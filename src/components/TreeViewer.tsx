import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Copy, Download } from 'lucide-react';
import { copyToClipboard, downloadFile, cn } from '../logic/utils';

interface TreeNodeProps {
  label: string;
  value: any;
  isLast?: boolean;
}

const TreeNode: React.FC<TreeNodeProps> = ({ label, value, isLast }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isObject = typeof value === 'object' && value !== null;
  const isArray = Array.isArray(value);

  const renderValue = (val: any) => {
    if (typeof val === 'string') return <span className="text-green-400">"{val}"</span>;
    if (typeof val === 'number') return <span className="text-orange-400">{val}</span>;
    if (typeof val === 'boolean') return <span className="text-blue-400">{val.toString()}</span>;
    if (val === null) return <span className="text-gray-500">null</span>;
    return null;
  };

  if (!isObject) {
    return (
      <div className="flex items-center py-0.5 font-mono text-[16px]">
        <span className="text-purple-400 mr-2">{label}:</span>
        {renderValue(value)}
        {!isLast && <span className="text-gray-500">,</span>}
      </div>
    );
  }

  const entries = Object.entries(value);

  return (
    <div className="font-mono text-[16px]">
      <div
        className="flex items-center py-0.5 cursor-pointer hover:bg-white/5 rounded"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-gray-400 mr-1">
          {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </span>
        <span className="text-purple-400 mr-2">{label}:</span>
        <span className="text-gray-500">{isArray ? '[' : '{'}</span>
        {!isOpen && <span className="text-gray-500 mx-1">...</span>}
        {!isOpen && <span className="text-gray-500">{isArray ? ']' : '}'}</span>}
        {!isOpen && !isLast && <span className="text-gray-500">,</span>}
      </div>
      {isOpen && (
        <div className="pl-6 border-l border-white/10 ml-2">
          {entries.map(([k, v], idx) => (
            <TreeNode key={k} label={isArray ? idx.toString() : k} value={v} isLast={idx === entries.length - 1} />
          ))}
        </div>
      )}
      {isOpen && (
        <div className="py-0.5 pl-6">
          <span className="text-gray-500">{isArray ? ']' : '}'}</span>
          {!isLast && <span className="text-gray-500">,</span>}
        </div>
      )}
    </div>
  );
};

interface TreeViewerProps {
  data: any;
  label?: string;
}

export const TreeViewer: React.FC<TreeViewerProps> = ({ data, label = 'root' }) => {
  const jsonString = JSON.stringify(data, null, 2);

  return (
    <div className="flex flex-col h-full bg-[#161625] rounded-lg">
      <div className="flex items-center justify-end gap-2 p-2 border-b border-[#2f2f45]">
        <button
          onClick={() => copyToClipboard(jsonString)}
          className="p-2 hover:bg-[#2f2f45] rounded-md transition-colors text-[#a0a0c0]"
          title="Copy JSON"
        >
          <Copy size={20} />
        </button>
        <button
          onClick={() => downloadFile(jsonString, 'data.json', 'application/json')}
          className="p-2 hover:bg-[#2f2f45] rounded-md transition-colors text-[#a0a0c0]"
          title="Download JSON"
        >
          <Download size={20} />
        </button>
      </div>
      <div className="flex-1 p-4 overflow-auto custom-scrollbar">
        <TreeNode label={label} value={data} isLast={true} />
      </div>
    </div>
  );
};
