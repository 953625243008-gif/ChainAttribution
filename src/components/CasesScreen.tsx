import React, { useState } from 'react';
import { CaseInvestigation, UserProfile } from '../types';
import { CaseDetailsModal } from './CaseDetailsModal';
import { SubpoenaGeneratorModal } from './SubpoenaGeneratorModal';

interface CasesScreenProps {
  cases: CaseInvestigation[];
  currentUser: UserProfile;
  onSelectCase: (caseItem: CaseInvestigation) => void;
  onNewInvestigation: () => void;
  onUpdateCase: (updatedCase: CaseInvestigation) => void;
}

export const CasesScreen: React.FC<CasesScreenProps> = ({
  cases,
  currentUser,
  onSelectCase,
  onNewInvestigation,
  onUpdateCase
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterNetwork, setFilterNetwork] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedCaseForModal, setSelectedCaseForModal] = useState<CaseInvestigation | null>(null);
  const [selectedCaseForSubpoena, setSelectedCaseForSubpoena] = useState<CaseInvestigation | null>(null);

  const filteredCases = cases.filter(c => {
    if (filterStatus !== 'all' && c.status !== filterStatus) return false;
    if (filterNetwork !== 'all' && c.network !== filterNetwork) return false;
    if (filterPriority !== 'all' && c.priority !== filterPriority) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        c.caseName.toLowerCase().includes(q) ||
        c.referenceId.toLowerCase().includes(q) ||
        c.targetAddress.toLowerCase().includes(q) ||
        c.attribution.vaspName.toLowerCase().includes(q) ||
        c.assignedAnalyst.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getPriorityBadge = (p: string) => {
    switch (p) {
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

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-bold text-slate-900 tracking-tight">
            Case Management &amp; Evidentiary Vault
          </h1>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Active evidentiary dossiers, subpoenas served, timeline notes, and forensic traces.
          </p>
        </div>
        <button
          onClick={onNewInvestigation}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-[13px] font-semibold hover:bg-slate-800 active:scale-[0.98] transition-all shadow-xs cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>Initiate New Trace</span>
        </button>
      </div>

      {/* Filter and Search Bar Bento Card */}
      <div className="bento-card p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-[260px] relative">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
            search
          </span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by case title, ref ID, wallet address, analyst, or VASP..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[13px] text-slate-900 outline-none focus:bg-white focus:border-slate-900 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[12px]">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider">Status:</span>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-3 text-[12px] font-medium outline-none focus:border-slate-900"
            >
              <option value="all">All Statuses</option>
              <option value="Triage">Triage</option>
              <option value="In Progress">In Progress</option>
              <option value="Under Review">Under Review</option>
              <option value="Subpoena Issued">Subpoena Issued</option>
              <option value="Asset Frozen">Asset Frozen</option>
              <option value="Complete">Complete</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider">Priority:</span>
            <select
              value={filterPriority}
              onChange={e => setFilterPriority(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-3 text-[12px] font-medium outline-none focus:border-slate-900"
            >
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider">Network:</span>
            <select
              value={filterNetwork}
              onChange={e => setFilterNetwork(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-3 text-[12px] font-medium outline-none focus:border-slate-900"
            >
              <option value="all">All Networks</option>
              <option value="BTC">Bitcoin (BTC)</option>
              <option value="ETH">Ethereum (ETH)</option>
              <option value="SOL">Solana (SOL)</option>
              <option value="TRX">Tron (TRX)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cases Table Bento Card */}
      <div className="bento-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="p-4 pl-5">Reference ID</th>
                <th className="p-4">Investigation Title</th>
                <th className="p-4">Assigned Officer</th>
                <th className="p-4">Network</th>
                <th className="p-4">Risk &amp; Patterns</th>
                <th className="p-4">Attributed VASP</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {filteredCases.map(item => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedCaseForModal(item)}
                  className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                >
                  <td className="p-4 pl-5 font-code text-[12px] font-bold text-slate-900 whitespace-nowrap">
                    {item.referenceId}
                  </td>
                  <td className="p-4 font-semibold text-slate-900 group-hover:text-slate-700 whitespace-nowrap">
                    <div>{item.caseName}</div>
                    <div className="text-[11px] text-slate-400 font-normal font-code truncate max-w-xs">
                      {item.targetAddress}
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap text-[12px] text-slate-700 font-medium">
                    {item.assignedAnalyst}
                  </td>
                  <td className="p-4 whitespace-nowrap font-bold text-[12px] text-slate-800">
                    {item.network}
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      {item.riskBreakdown && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${getPriorityBadge(item.riskBreakdown.riskTier)}`}>
                          {item.riskBreakdown.overallScore}/100 Risk
                        </span>
                      )}
                      {(item.launderingPatterns || []).length > 0 && (
                        <span className="bg-purple-100 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
                          {item.launderingPatterns?.length} Patterns
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap font-medium text-slate-900">
                    <div>{item.attribution.vaspName}</div>
                    <div className="text-[10px] text-emerald-700 font-bold">
                      {item.attribution.confidenceScore}% confidence
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        item.status === 'In Progress'
                          ? 'bg-blue-50 text-blue-800'
                          : item.status === 'Subpoena Issued'
                          ? 'bg-amber-50 text-amber-800'
                          : item.status === 'Asset Frozen'
                          ? 'bg-purple-50 text-purple-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 pr-5 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedCaseForModal(item)}
                        className="px-2.5 py-1.5 bg-white border border-slate-200 text-slate-700 text-[11px] font-semibold rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        Manage
                      </button>
                      <button
                        onClick={() => onSelectCase(item)}
                        className="px-3 py-1.5 bg-slate-900 text-white text-[11px] font-semibold rounded-xl hover:bg-slate-800 transition-colors shadow-xs cursor-pointer"
                      >
                        Trace Graph
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Case Details / Management Modal */}
      {selectedCaseForModal && (
        <CaseDetailsModal
          caseData={selectedCaseForModal}
          currentUser={currentUser}
          onClose={() => setSelectedCaseForModal(null)}
          onUpdateCase={updated => {
            onUpdateCase(updated);
            setSelectedCaseForModal(updated);
          }}
          onOpenTrace={() => {
            const c = selectedCaseForModal;
            setSelectedCaseForModal(null);
            onSelectCase(c);
          }}
          onOpenSubpoena={() => {
            setSelectedCaseForSubpoena(selectedCaseForModal);
          }}
        />
      )}

      {/* Subpoena Package Generator */}
      {selectedCaseForSubpoena && (
        <SubpoenaGeneratorModal
          caseData={selectedCaseForSubpoena}
          user={currentUser}
          onClose={() => setSelectedCaseForSubpoena(null)}
        />
      )}
    </div>
  );
};
