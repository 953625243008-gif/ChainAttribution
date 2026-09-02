import React from 'react';
import { CrossChainHop } from '../types';

interface CrossChainPathViewProps {
  crossChainHops?: CrossChainHop[];
}

export const CrossChainPathView: React.FC<CrossChainPathViewProps> = ({ crossChainHops }) => {
  if (!crossChainHops || crossChainHops.length === 0) {
    return (
      <div className="bento-card p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[24px]">swap_horiz</span>
        </div>
        <h3 className="text-[16px] font-bold text-slate-900">Single-Chain Flow</h3>
        <p className="text-slate-500 text-[13px] max-w-md mx-auto">
          No cross-chain bridge or DEX swap hops detected for this investigation. All fund movements occurred natively on the primary layer.
        </p>
      </div>
    );
  }

  const getNetworkBadge = (net: string) => {
    switch (net) {
      case 'ETH':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'BTC':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'SOL':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'TRX':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'ARB':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'BSC':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="bento-card p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Multi-Chain Interoperability
            </span>
            <span className="bg-purple-100 text-purple-800 border border-purple-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
              {crossChainHops.length} Bridge {crossChainHops.length === 1 ? 'Hop' : 'Hops'}
            </span>
          </div>
          <h3 className="text-[18px] font-bold text-slate-900 mt-1">
            Cross-Chain Bridge &amp; Swap Journey
          </h3>
        </div>
      </div>

      {/* Cross-chain hop timeline */}
      <div className="space-y-4">
        {crossChainHops.map((hop, idx) => (
          <div
            key={hop.id}
            className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl space-y-3"
          >
            {/* Top Bar: Bridge Protocol + Status */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-[12px]">
                  {idx + 1}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-[13px]">
                    {hop.bridgeProtocol}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {hop.timestamp}
                  </div>
                </div>
              </div>

              <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                {hop.status}
              </span>
            </div>

            {/* Visual Cross-Chain Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-7 items-center gap-2 bg-white border border-slate-200/90 p-3.5 rounded-xl">
              {/* Origin Chain */}
              <div className="sm:col-span-3 space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getNetworkBadge(hop.fromNetwork)}`}>
                    {hop.fromNetwork}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Source</span>
                </div>
                <div className="text-[14px] font-bold text-slate-900 font-mono">
                  {hop.amountIn} {hop.tokenIn}
                </div>
                <div className="text-[11px] font-code text-slate-500 truncate" title={hop.sourceAddress}>
                  {hop.sourceAddress}
                </div>
              </div>

              {/* Arrow / Bridge Icon */}
              <div className="sm:col-span-1 flex flex-col items-center justify-center py-2 sm:py-0">
                <span className="material-symbols-outlined text-purple-600 text-[22px] hidden sm:block">
                  arrow_forward
                </span>
                <span className="material-symbols-outlined text-purple-600 text-[22px] sm:hidden">
                  arrow_downward
                </span>
                <span className="text-[10px] text-slate-400 font-bold mt-0.5">
                  Fee: {hop.fee}
                </span>
              </div>

              {/* Destination Chain */}
              <div className="sm:col-span-3 space-y-1 sm:text-right">
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Target</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getNetworkBadge(hop.toNetwork)}`}>
                    {hop.toNetwork}
                  </span>
                </div>
                <div className="text-[14px] font-bold text-emerald-700 font-mono">
                  {hop.amountOut} {hop.tokenOut}
                </div>
                <div className="text-[11px] font-code text-slate-500 truncate" title={hop.destinationAddress}>
                  {hop.destinationAddress}
                </div>
              </div>
            </div>

            {/* Proof hashes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
              <div className="bg-slate-100/70 p-2 rounded-xl flex items-center justify-between">
                <span className="text-slate-500 font-bold uppercase">Source TX:</span>
                <span className="font-code text-slate-700 truncate max-w-[200px]">{hop.sourceTxHash}</span>
              </div>
              <div className="bg-slate-100/70 p-2 rounded-xl flex items-center justify-between">
                <span className="text-slate-500 font-bold uppercase">Target TX:</span>
                <span className="font-code text-slate-700 truncate max-w-[200px]">{hop.destinationTxHash}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
