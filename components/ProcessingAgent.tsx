
import React from 'react';
import { ProcessingStep } from '../types';

interface ProcessingAgentProps {
  step: ProcessingStep;
}

const ProcessingAgent: React.FC<ProcessingAgentProps> = ({ step }) => {
  const steps: { key: ProcessingStep; label: string; icon: string }[] = [
    { key: 'searching', label: 'NETWORK DEEP SCAN', icon: '📡' },
    { key: 'scripting', label: 'NARRATIVE SYNTHESIS', icon: '🧠' },
    { key: 'synthesizing', label: 'VOCAL CALIBRATION', icon: '🔊' },
  ];

  if (step === 'idle') return null;

  return (
    <div className="mt-8 space-y-3 bg-black/40 p-4 border border-slate-800 shadow-inner">
      <div className="text-[9px] font-mono text-slate-600 mb-4 tracking-[0.3em] uppercase border-b border-slate-800 pb-2">Pipeline Status: [LIVE]</div>
      {steps.map((s, i) => {
        const isActive = step === s.key;
        const isPast = steps.findIndex(x => x.key === step) > i || step === 'completed';
        
        return (
          <div
            key={s.key}
            className={`flex items-center gap-4 p-3 border transition-all duration-300 rounded-none ${
              isActive ? 'bg-red-600/10 border-red-600/50 shadow-[0_0_20px_rgba(220,38,38,0.15)]' : 
              isPast ? 'bg-slate-900/50 border-slate-800 opacity-60' : 
              'bg-transparent border-slate-900 opacity-20'
            }`}
          >
            <div className={`text-lg grayscale ${isActive ? 'grayscale-0 animate-pulse' : ''}`}>{s.icon}</div>
            <div className="flex-1">
              <div className={`text-xs font-cnn font-bold tracking-tight uppercase ${isActive ? 'text-red-500' : 'text-slate-400'}`}>
                {s.label}
              </div>
              {isActive && (
                <div className="text-[9px] font-mono text-red-700 animate-pulse mt-0.5 uppercase">
                  &gt; SYNCING_PACKETS... [78% DONE]
                </div>
              )}
            </div>
            {isPast && (
              <div className="text-red-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ProcessingAgent;
