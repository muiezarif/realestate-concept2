import React from 'react';
import { CheckCircle, RefreshCw, Clock } from 'lucide-react';

interface StatusItem {
  label: string;
  status: 'complete' | 'in-progress' | 'pending';
  progress?: number;
  date?: string;
}

interface AssetStatusProps {
  projectName: string;
  location: string;
  overallProgress: number;
  statuses: StatusItem[];
}

export default function AssetStatus({ 
  projectName, 
  location, 
  overallProgress, 
  statuses 
}: AssetStatusProps) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-6 shadow-lg border border-[#334155]">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f8fafc] mb-1">{projectName}</h2>
        <p className="text-[#94a3b8] text-sm">{location}</p>
      </div>

      {/* Overall Progress */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[#94a3b8] text-sm">Overall Progress</span>
          <span className="text-[#f8fafc] font-semibold">{overallProgress}%</span>
        </div>
        <div className="w-full bg-[#334155] rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-[#2563eb] to-[#10b981] h-full rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>

      {/* Status List */}
      <div className="space-y-4">
        {statuses.map((status, index) => (
          <div 
            key={index}
            className="flex items-center justify-between p-3 rounded-lg bg-[#0f172a]/50 border border-[#334155]/50 hover:border-[#334155] transition-colors"
          >
            <div className="flex items-center gap-3">
              {status.status === 'complete' && (
                <CheckCircle className="w-5 h-5 text-[#10b981]" />
              )}
              {status.status === 'in-progress' && (
                <RefreshCw className="w-5 h-5 text-[#2563eb] animate-spin-slow" />
              )}
              {status.status === 'pending' && (
                <Clock className="w-5 h-5 text-[#94a3b8]" />
              )}
              <span className="text-[#f8fafc] text-sm">{status.label}</span>
            </div>
            <div className="text-right">
              {status.status === 'complete' && (
                <span className="text-[#10b981] text-sm font-medium">Complete</span>
              )}
              {status.status === 'in-progress' && status.progress !== undefined && (
                <span className="text-[#2563eb] text-sm font-medium">{status.progress}%</span>
              )}
              {status.status === 'pending' && status.date && (
                <span className="text-[#94a3b8] text-sm">{status.date}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
