import React from 'react';
import { FileText, Download, Lock } from 'lucide-react';

interface Document {
  name: string;
  date: string;
  size: string;
}

interface DocumentVaultProps {
  documents: Document[];
}

export default function DocumentVault({ documents }: DocumentVaultProps) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-6 shadow-lg border border-[#334155]">
      <div className="flex items-center gap-2 mb-6">
        <Lock className="w-5 h-5 text-[#10b981]" />
        <h2 className="text-xl font-semibold text-[#f8fafc]">Secure Documents</h2>
      </div>

      <div className="space-y-3">
        {documents.map((doc, index) => (
          <div 
            key={index}
            className="flex items-center justify-between p-4 rounded-lg bg-[#0f172a]/50 border border-[#334155]/50 hover:border-[#2563eb] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#94a3b8] group-hover:text-[#2563eb] transition-colors" />
              <div>
                <p className="text-[#f8fafc] text-sm font-medium">{doc.name}</p>
                <p className="text-[#94a3b8] text-xs">{doc.date} • {doc.size}</p>
              </div>
            </div>
            <button className="p-2 rounded-lg bg-[#334155]/50 hover:bg-[#2563eb] transition-colors">
              <Download className="w-4 h-4 text-[#f8fafc]" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
