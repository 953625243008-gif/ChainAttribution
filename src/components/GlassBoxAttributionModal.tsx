import React from 'react';
import { AttributionEvidence, CaseInvestigation } from '../types';

interface GlassBoxAttributionModalProps {
  caseData: CaseInvestigation;
  onClose: () => void;
  onOpenSubpoena?: () => void;
}

export const GlassBoxAttributionModal: React.FC<GlassBoxAttributionModalProps> = ({
  caseData,
  onClose,
  onOpenSubpoena
}) => {
  const attribution = caseData.attribution;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-3xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-emerald-400">
              <span className="material-symbols-outlined text-[24px]">visibility</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold tracking-wider uppercase text-slate-300">
                  Glass-Box Forensic Explanation
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {attribution.confidenceScore}% Confidence ({attribution.confidenceLevel})
                </span>
              </div>
              <h2 className="text-[19px] font-bold text-white tracking-tight mt-0.5">
                Why was this wallet attributed to {attribution.vaspName}?
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-[13px]">
          {/* Executive Reasoning Banner */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-slate-700">psychology</span>
              <span>Forensic Reasoning &amp; Entity Synthesis</span>
            </div>
            <p className="text-slate-800 leading-relaxed font-medium">
              {attribution.reasoning}
            </p>
          </div>

          {/* Key Attribution Heuristics */}
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-slate-700">hub</span>
              <span>Forensic Clustering Heuristics Applied</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {attribution.heuristicsUsed.map((heuristic, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-start gap-2.5"
                >
                  <div className="w-6 h-6 rounded-lg bg-slate-900 text-white flex items-center justify-center text-[11px] font-bold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 text-[13px]">{heuristic}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Verified against on-chain block history &amp; cluster graph.
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* On-Chain Evidence Breakdown */}
          {attribution.evidenceItems && attribution.evidenceItems.length > 0 && (
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-slate-700">verified</span>
                <span>Cryptographic Evidence &amp; Proof Citations</span>
              </h3>
              <div className="space-y-3">
                {attribution.evidenceItems.map(ev => (
                  <div
                    key={ev.id}
                    className="p-4 bg-slate-50/70 border border-slate-200/90 rounded-2xl space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-slate-900 text-[13px] flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-emerald-600">check_circle</span>
                        <span>{ev.title}</span>
                      </div>
                      <span className="text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                        {ev.confidencePct}% match
                      </span>
                    </div>
                    <p className="text-slate-700 text-[12px] leading-relaxed pl-6">
                      {ev.detail}
                    </p>
                    {ev.txHash && (
                      <div className="pl-6 pt-1 flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 font-bold uppercase">TXID Proof:</span>
                        <span className="font-code text-[11px] text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded-lg truncate max-w-md">
                          {ev.txHash}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Legal / Subpoena Readiness */}
          <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Legal Jurisdiction &amp; Subpoena Target
              </div>
              <div className="text-[14px] font-bold text-white">{attribution.vaspName} ({attribution.vaspType})</div>
              <div className="text-[12px] text-slate-300">
                Jurisdiction: <span className="text-white font-medium">{attribution.subpoenaJurisdiction}</span> | Email: <span className="text-emerald-400 font-code">{attribution.complianceEmail}</span>
              </div>
            </div>

            {onOpenSubpoena && (
              <button
                onClick={() => {
                  onClose();
                  onOpenSubpoena();
                }}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-[12px] flex items-center gap-1.5 transition-all shadow-md cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]">gavel</span>
                <span>Draft Subpoena Request</span>
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 text-white text-[12px] font-bold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
