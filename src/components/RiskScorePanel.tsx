import React from 'react';
import { RiskBreakdown } from '../types';

interface RiskScorePanelProps {
  riskBreakdown?: RiskBreakdown;
  targetAddress: string;
  network: string;
}

export const RiskScorePanel: React.FC<RiskScorePanelProps> = ({
  riskBreakdown,
  targetAddress,
  network
}) => {
  if (!riskBreakdown) {
    return (
      <div className="bento-card p-5 space-y-3">
        <div className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">
          Forensic Risk Engine
        </div>
        <p className="text-slate-600 text-[13px]">
          Computing heuristic risk matrix for address {targetAddress.slice(0, 10)}...
        </p>
      </div>
    );
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'critical':
        return { bg: 'bg-red-500', text: 'text-red-700', badge: 'bg-red-100 text-red-800 border-red-200' };
      case 'high':
        return { bg: 'bg-orange-500', text: 'text-orange-700', badge: 'bg-orange-100 text-orange-800 border-orange-200' };
      case 'medium':
        return { bg: 'bg-amber-500', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-800 border-amber-200' };
      case 'low':
        return { bg: 'bg-emerald-500', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
      default:
        return { bg: 'bg-slate-500', text: 'text-slate-700', badge: 'bg-slate-100 text-slate-800 border-slate-200' };
    }
  };

  const colors = getTierColor(riskBreakdown.riskTier);

  return (
    <div className="bento-card p-5 space-y-5">
      {/* Header with Risk Meter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Heuristic Risk Assessment
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase ${colors.badge}`}>
              {riskBreakdown.riskTier} Risk
            </span>
          </div>
          <div className="text-[18px] font-bold text-slate-900 mt-1">
            Wallet Threat &amp; Obfuscation Index
          </div>
        </div>

        {/* Big Score Meter */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 px-4 py-2 rounded-2xl">
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Threat Score</div>
            <div className="text-[24px] font-bold text-slate-900 leading-none">
              {riskBreakdown.overallScore}<span className="text-[14px] text-slate-400 font-normal">/100</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-slate-200 flex items-center justify-center relative overflow-hidden">
            <div
              className={`absolute bottom-0 left-0 right-0 ${colors.bg} transition-all duration-1000`}
              style={{ height: `${riskBreakdown.overallScore}%`, opacity: 0.85 }}
            />
            <span className="relative font-bold text-[12px] text-slate-900 z-10">
              {riskBreakdown.overallScore}
            </span>
          </div>
        </div>
      </div>

      {/* Core Risk Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-2xl">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mixer Exposure</div>
          <div className="text-[16px] font-bold text-slate-900 mt-0.5">
            {riskBreakdown.mixerExposurePct}%
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-red-500 h-full rounded-full"
              style={{ width: `${Math.min(riskBreakdown.mixerExposurePct, 100)}%` }}
            />
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-2xl">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">OFAC Listed</div>
          <div className={`text-[16px] font-bold mt-0.5 ${riskBreakdown.ofacStatus ? 'text-red-600' : 'text-emerald-600'}`}>
            {riskBreakdown.ofacStatus ? 'MATCHED' : 'CLEAR'}
          </div>
          <div className="text-[10px] text-slate-500 mt-1 truncate">
            {riskBreakdown.sanctionMatches && riskBreakdown.sanctionMatches.length > 0 ? riskBreakdown.sanctionMatches[0] : 'No SDN hits'}
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-2xl">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bridge Hopping</div>
          <div className="text-[16px] font-bold text-slate-900 mt-0.5">
            {riskBreakdown.bridgeExposurePct}%
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-purple-500 h-full rounded-full"
              style={{ width: `${Math.min(riskBreakdown.bridgeExposurePct, 100)}%` }}
            />
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-2xl">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Velocity</div>
          <div className="text-[16px] font-bold text-slate-900 mt-0.5">
            {riskBreakdown.velocityPerHour} <span className="text-[11px] font-normal text-slate-500">hops/hr</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Rapid Layering</div>
        </div>
      </div>

      {/* Factor Breakdown */}
      {riskBreakdown.factors && riskBreakdown.factors.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Risk Factor Breakdown
          </div>
          <div className="space-y-2">
            {riskBreakdown.factors.map((factor, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-50/80 border border-slate-200/60 rounded-2xl flex items-center justify-between text-[12px]"
              >
                <div className="space-y-0.5 max-w-[80%]">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    {factor.flagged && (
                      <span className="material-symbols-outlined text-[15px] text-red-500">warning</span>
                    )}
                    <span>{factor.category}</span>
                    <span className="text-[10px] font-normal text-slate-400">(Weight: {factor.weight}%)</span>
                  </div>
                  <div className="text-slate-600 text-[11px]">{factor.details}</div>
                </div>
                <div className="text-right">
                  <span className={`font-bold text-[13px] ${factor.score >= 80 ? 'text-red-600' : factor.score >= 50 ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {factor.score}/100
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
