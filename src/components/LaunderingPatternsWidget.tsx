import React from 'react';
import { LaunderingPattern } from '../types';

interface LaunderingPatternsWidgetProps {
  patterns?: LaunderingPattern[];
  onHighlightPattern?: (pattern: LaunderingPattern) => void;
  activeHighlightedPatternId?: string | null;
}

export const LaunderingPatternsWidget: React.FC<LaunderingPatternsWidgetProps> = ({
  patterns,
  onHighlightPattern,
  activeHighlightedPatternId
}) => {
  if (!patterns || patterns.length === 0) {
    return null;
  }

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getPatternIcon = (type: string) => {
    switch (type) {
      case 'peel-chain':
        return 'call_split';
      case 'mixer-layering':
        return 'blur_on';
      case 'cross-chain-bridge':
        return 'swap_horiz';
      case 'fan-out':
        return 'alt_route';
      case 'exchange-hopping':
        return 'currency_exchange';
      default:
        return 'pattern';
    }
  };

  return (
    <div className="bento-card p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Automated Heuristic Engine
          </span>
          <span className="bg-red-100 text-red-800 border border-red-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
            {patterns.length} Laundering {patterns.length === 1 ? 'Pattern' : 'Patterns'} Flagged
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {patterns.map(pat => {
          const isSelected = activeHighlightedPatternId === pat.id;
          return (
            <div
              key={pat.id}
              onClick={() => onHighlightPattern && onHighlightPattern(pat)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-slate-900/20'
                  : 'bg-slate-50/80 text-slate-900 border-slate-200/80 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-800'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {getPatternIcon(pat.type)}
                    </span>
                  </div>
                  <span className="font-bold text-[13px]">{pat.name}</span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md border uppercase ${
                    isSelected ? 'bg-white/20 text-white border-white/30' : getSeverityBadge(pat.severity)
                  }`}
                >
                  {pat.severity}
                </span>
              </div>

              <p className={`text-[12px] leading-relaxed mb-3 ${isSelected ? 'text-slate-200' : 'text-slate-600'}`}>
                {pat.description}
              </p>

              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-200/50">
                <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                  Confidence: <strong>{pat.confidence}%</strong>
                </span>
                <span className={`flex items-center gap-1 font-semibold ${isSelected ? 'text-emerald-400' : 'text-slate-900'}`}>
                  <span className="material-symbols-outlined text-[14px]">visibility</span>
                  <span>{isSelected ? 'Highlight Active' : 'Highlight on Graph'}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
