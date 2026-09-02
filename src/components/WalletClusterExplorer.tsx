import React, { useState } from 'react';
import { WalletCluster } from '../types';

interface WalletClusterExplorerProps {
  clusters?: WalletCluster[];
}

export const WalletClusterExplorer: React.FC<WalletClusterExplorerProps> = ({ clusters }) => {
  const [selectedClusterId, setSelectedClusterId] = useState<string>(
    clusters && clusters.length > 0 ? clusters[0].clusterId : ''
  );
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);

  if (!clusters || clusters.length === 0) {
    return (
      <div className="bento-card p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[24px]">bubble_chart</span>
        </div>
        <h3 className="text-[16px] font-bold text-slate-900">No Clusters Formed</h3>
        <p className="text-slate-500 text-[13px] max-w-md mx-auto">
          Common-input clustering heuristics have not combined multiple addresses into an entity group for this case.
        </p>
      </div>
    );
  }

  const activeCluster = clusters.find(c => c.clusterId === selectedClusterId) || clusters[0];

  const handleCopy = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(address);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'exchange':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'mixer':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'darknet':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'illicit-entity':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="bento-card p-5 space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Entity Intelligence &amp; Co-Spending
            </span>
            <span className="bg-indigo-100 text-indigo-800 border border-indigo-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
              {clusters.length} {clusters.length === 1 ? 'Cluster' : 'Clusters'} Identified
            </span>
          </div>
          <h3 className="text-[18px] font-bold text-slate-900 mt-1">
            Wallet Clustering &amp; Ownership Heuristics
          </h3>
        </div>

        {/* Cluster Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {clusters.map(c => (
            <button
              key={c.clusterId}
              onClick={() => setSelectedClusterId(c.clusterId)}
              className={`px-3 py-1.5 rounded-xl text-[12px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                c.clusterId === activeCluster.clusterId
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {c.entityName}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Cluster Details Bento Box */}
      <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[16px] font-bold text-slate-900">{activeCluster.entityName}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border uppercase ${getCategoryBadge(activeCluster.entityCategory)}`}>
                {activeCluster.entityCategory}
              </span>
            </div>
            <div className="text-[12px] text-slate-500 mt-0.5">
              Heuristic: <span className="font-semibold text-slate-700">{activeCluster.commonHeuristic}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-right">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Clustered Wallets</div>
              <div className="text-[18px] font-bold text-slate-900">{activeCluster.memberCount} addresses</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Total Volume</div>
              <div className="text-[18px] font-bold text-slate-900 font-mono">
                ${(activeCluster.totalVolumeUSD / 1000000).toFixed(1)}M
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Confidence</div>
              <div className="text-[18px] font-bold text-emerald-600">{activeCluster.confidence}%</div>
            </div>
          </div>
        </div>

        {/* Tags */}
        {activeCluster.depositTags && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeCluster.depositTags.map((tag, idx) => (
              <span
                key={idx}
                className="bg-white border border-slate-200 text-slate-700 px-2.5 py-0.5 rounded-lg text-[11px] font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Sample Member Addresses */}
        <div className="space-y-2 pt-2 border-t border-slate-200/70">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Verified Clustered Member Addresses ({activeCluster.sampleAddresses.length} sample of {activeCluster.memberCount})
          </div>
          <div className="space-y-1.5">
            {activeCluster.sampleAddresses.map((addr, idx) => (
              <div
                key={idx}
                className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-center justify-between text-[12px] font-code text-slate-700"
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="w-5 h-5 rounded-md bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                    {idx + 1}
                  </span>
                  <span className="truncate">{addr}</span>
                </div>
                <button
                  onClick={() => handleCopy(addr)}
                  className="text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-1 text-[11px] font-sans px-2 py-0.5 rounded-md hover:bg-slate-100 ml-2"
                >
                  <span className="material-symbols-outlined text-[14px]">content_copy</span>
                  <span>{copiedAddress === addr ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
