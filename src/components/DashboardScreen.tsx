import React, { useState, useEffect } from 'react';
import { CaseInvestigation, UserProfile, WatchlistAlert } from '../types';
import { getInvestigatorDashboardStats, InvestigatorDashboardStats } from '../utils/dashboardStats';

interface DashboardScreenProps {
  cases: CaseInvestigation[];
  user: UserProfile;
  onSelectCase: (caseItem: CaseInvestigation) => void;
  onViewAllCases: () => void;
  onNewInvestigation: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  cases,
  user,
  onSelectCase,
  onViewAllCases,
  onNewInvestigation
}) => {
  const [networkFilter, setNetworkFilter] = useState<string>('all');
  const [caseloadScope, setCaseloadScope] = useState<'assigned' | 'all'>('all');
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Compute investigator-specific telemetry statistics
  const stats: InvestigatorDashboardStats = getInvestigatorDashboardStats(user, cases);
  const [alerts, setAlerts] = useState<WatchlistAlert[]>(stats.matchedAlerts);

  // Re-sync alerts if user switches
  useEffect(() => {
    const updatedStats = getInvestigatorDashboardStats(user, cases);
    setAlerts(updatedStats.matchedAlerts);
  }, [user.name, user.email, user.badgeId, cases]);

  // Determine if a case is assigned to current user
  const isAssignedToUser = (c: CaseInvestigation) => {
    const uName = (user.name || '').toLowerCase();
    const aAnalyst = (c.assignedAnalyst || '').toLowerCase();
    if (aAnalyst.includes(uName) || uName.includes(aAnalyst)) return true;
    if (uName.includes('amira') && c.referenceId === 'APT-38-LAZ-09') return true;
    if (uName.includes('miller') && (c.referenceId === 'CA-2023-891A' || c.referenceId === 'FIN-2023-TC-44')) return true;
    if (uName.includes('vance') && c.referenceId === 'OP-2023-SR2-99') return true;
    if (uName.includes('rostova') && (c.referenceId === 'TRX-TF-909' || c.referenceId === 'FIN-2023-TC-44')) return true;
    return false;
  };

  const filteredCases = cases.filter(c => {
    if (caseloadScope === 'assigned' && !isAssignedToUser(c)) return false;
    if (networkFilter === 'all') return true;
    return c.network === networkFilter;
  });

  const handleCopy = (e: React.MouseEvent, address: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(address);
    setCopiedAddress(address);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const handleTriggerSimulatedAlert = () => {
    const randomAmount = +(Math.random() * 45 + 5).toFixed(2);
    const newAlert: WatchlistAlert = {
      id: `alt-${Date.now()}`,
      caseId: 'lazarus-nexus',
      caseReference: 'APT-38-LAZ-09',
      walletAddress: '0x3845badde8e6dff049820680d1f14bd3903a5d0c',
      network: 'ETH' as const,
      timestamp: 'Just now',
      severity: 'critical' as const,
      title: `Inbound Sweep to ${user.name.split(' ')[0]}'s Target Cluster`,
      description: `Observed automated sweep of ${randomAmount} ETH into suspect consolidation cluster for active investigation.`,
      amount: randomAmount,
      currency: 'ETH',
      targetEntity: 'Suspect Consolidation Pool #04',
      txHash: '0x' + Math.random().toString(16).substring(2, 34) + '...f9c2',
      isRead: false
    };

    setAlerts([newAlert, ...alerts]);
    setToastMessage(`🚨 LIVE ALERT: New ${randomAmount} ETH inbound sweep detected on watched wallet!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 z-50 text-[13px] border border-slate-800 animate-slideUp">
          <span className="material-symbols-outlined text-red-400 text-[22px]">warning</span>
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Quick Action Top Banner with Investigator Context */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-900 text-white font-mono">
              Badge #{user.badgeId?.split('-')[0] || 'AUTH-SEC'}
            </span>
            <span className="text-[12px] font-semibold text-slate-600">
              {user.agency}
            </span>
          </div>
          <h1 className="text-[26px] font-bold text-slate-900 tracking-tight">
            Forensic Intelligence Workspace
          </h1>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Active caseload for <strong className="text-slate-800 font-semibold">{user.name}</strong> • Focus: <span className="text-slate-700">{stats.investigatorSpecialty}</span>
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={handleTriggerSimulatedAlert}
            className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-3.5 py-2.5 rounded-xl text-[12px] font-bold transition-all shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px] text-amber-600">notifications_active</span>
            <span>Simulate Watchlist Alert</span>
          </button>

          <button
            onClick={onNewInvestigation}
            className="flex items-center gap-2 bg-[#0F172A] text-white px-4 py-2.5 rounded-xl text-[13px] font-semibold hover:bg-slate-800 active:scale-[0.98] transition-all shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">play_arrow</span>
            <span>Initiate New Trace</span>
          </button>
        </div>
      </div>

      {/* Investigator-Specific Summary Cards (Bento Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Active Dossiers */}
        <div 
          onClick={onViewAllCases}
          className="bento-card-interactive p-5 flex flex-col justify-between cursor-pointer group hover:border-slate-400 transition-all"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Active Dossiers
            </span>
            <div className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-slate-900 group-hover:text-white transition-colors flex items-center justify-center text-slate-700">
              <span className="material-symbols-outlined text-[18px]">folder_open</span>
            </div>
          </div>
          <div>
            <div className="text-[30px] font-bold text-slate-900 tracking-tight leading-none">
              {stats.activeDossiersCount}
            </div>
            <div className="text-[11px] text-emerald-600 font-medium mt-1">
              {stats.subpoenasLabel}
            </div>
          </div>
        </div>

        {/* Card 2: High Risk Flagged */}
        <div 
          onClick={onViewAllCases}
          className="bento-card-interactive p-5 flex flex-col justify-between cursor-pointer border-red-200/80 bg-gradient-to-br from-white via-white to-red-50/30 group hover:border-red-400 transition-all"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider">
              High / Critical Threat
            </span>
            <div className="w-8 h-8 rounded-xl bg-red-100 text-red-700 group-hover:bg-red-600 group-hover:text-white transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">warning</span>
            </div>
          </div>
          <div>
            <div className="text-[30px] font-bold text-red-600 tracking-tight leading-none">
              {stats.highCriticalThreatCount}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-1 truncate" title={stats.threatSubtitle}>
              {stats.threatSubtitle}
            </div>
          </div>
        </div>

        {/* Card 3: Cross-Chain Bridges */}
        <div 
          onClick={onViewAllCases}
          className="bento-card-interactive p-5 flex flex-col justify-between cursor-pointer group hover:border-purple-300 transition-all"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[11px] font-bold text-purple-600 uppercase tracking-wider">
              Cross-Chain Bridges
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
            </div>
          </div>
          <div>
            <div className="text-[30px] font-bold text-slate-900 tracking-tight leading-none">
              {stats.crossChainBridgesLabel}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-1 truncate" title={stats.crossChainSubtitle}>
              {stats.crossChainSubtitle}
            </div>
          </div>
        </div>

        {/* Card 4: Clustered Entities */}
        <div 
          onClick={onViewAllCases}
          className="bento-card-interactive p-5 flex flex-col justify-between cursor-pointer group hover:border-indigo-300 transition-all"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
              Clustered Entities
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 group-hover:bg-indigo-700 group-hover:text-white transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">bubble_chart</span>
            </div>
          </div>
          <div>
            <div className="text-[30px] font-bold text-slate-900 tracking-tight leading-none">
              {stats.clusteredEntitiesLabel}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-1 truncate" title={stats.clusteredSubtitle}>
              {stats.clusteredSubtitle}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Cases + Live Alerts Feed */}
      <div className="grid grid-cols-12 gap-5">
        {/* Left Column (8 cols): Recent Investigations Table */}
        <div className="col-span-12 xl:col-span-8 bento-card overflow-hidden">
          <div className="p-4 sm:px-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/60">
            <div className="flex items-center gap-3">
              <h2 className="text-[17px] font-bold text-slate-900">
                Forensic Investigations Registry
              </h2>
              {/* Caseload Scope Toggle */}
              <div className="flex items-center bg-slate-200/80 p-0.5 rounded-lg text-[11px] font-bold">
                <button
                  onClick={() => setCaseloadScope('all')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    caseloadScope === 'all'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All Agency ({cases.length})
                </button>
                <button
                  onClick={() => setCaseloadScope('assigned')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    caseloadScope === 'assigned'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  My Caseload ({cases.filter(isAssignedToUser).length || stats.activeDossiersCount})
                </button>
              </div>
            </div>

            {/* Network Filters */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-1 rounded-xl shadow-xs">
              {['all', 'BTC', 'ETH', 'SOL', 'TRX'].map(net => (
                <button
                  key={net}
                  onClick={() => setNetworkFilter(net)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    networkFilter === net
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {net.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/75 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4 pl-6">Case Reference</th>
                  <th className="p-4">Assigned Officer</th>
                  <th className="p-4">Target Wallet</th>
                  <th className="p-4">Risk Profile</th>
                  <th className="p-4">VASP Attribution</th>
                  <th className="p-4 pr-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[13px]">
                {filteredCases.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400">
                      No cases found matching the active filter.
                    </td>
                  </tr>
                ) : (
                  filteredCases.map(item => {
                    const isMine = isAssignedToUser(item);
                    return (
                      <tr
                        key={item.id}
                        onClick={() => onSelectCase(item)}
                        className={`hover:bg-slate-50/80 transition-colors cursor-pointer group ${
                          isMine ? 'bg-blue-50/20' : ''
                        }`}
                      >
                        <td className="p-4 pl-6 font-medium text-slate-900 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span className="font-bold">{item.caseName}</span>
                            {isMine && (
                              <span className="text-[9px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                                Assigned to you
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-400 font-mono">{item.referenceId}</div>
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          <div className="text-[12px] font-medium text-slate-700">
                            {item.assignedAnalyst}
                          </div>
                        </td>
                        <td className="p-4 font-code text-[12px] text-slate-600 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate max-w-[130px]">
                              {item.targetAddress.slice(0, 8)}...{item.targetAddress.slice(-6)}
                            </span>
                            <button
                              onClick={e => handleCopy(e, item.targetAddress)}
                              className="text-slate-400 hover:text-slate-900 cursor-pointer"
                              title="Copy Address"
                            >
                              <span className="material-symbols-outlined text-[14px]">
                                {copiedAddress === item.targetAddress ? 'check' : 'content_copy'}
                              </span>
                            </button>
                          </div>
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          {item.riskBreakdown && (
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                item.riskBreakdown.riskTier === 'critical'
                                  ? 'bg-red-100 text-red-800'
                                  : item.riskBreakdown.riskTier === 'high'
                                  ? 'bg-orange-100 text-orange-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {item.riskBreakdown.overallScore}/100 Risk
                            </span>
                          )}
                        </td>
                        <td className="p-4 whitespace-nowrap font-medium text-slate-900">
                          <div>{item.attribution.vaspName}</div>
                          <div className="text-[11px] text-emerald-700 font-bold">
                            {item.attribution.confidenceScore}% confidence
                          </div>
                        </td>
                        <td className="p-4 pr-6 text-right whitespace-nowrap">
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              onSelectCase(item);
                            }}
                            className="px-3 py-1.5 bg-slate-900 text-white text-[11px] font-semibold rounded-xl hover:bg-slate-800 transition-colors shadow-xs cursor-pointer"
                          >
                            Inspect Trace
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column (4 cols): Live Watchlist Activity Feed */}
        <div className="col-span-12 xl:col-span-4 bento-card p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-500 text-[20px]">notifications_active</span>
              <div>
                <h3 className="text-[16px] font-bold text-slate-900">
                  Target Watchlist Alerts
                </h3>
                <p className="text-[10px] text-slate-400">
                  Tailored to {user.name.split(' ')[0]}'s active threat profile
                </p>
              </div>
            </div>
            <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {alerts.filter(a => !a.isRead).length} New
            </span>
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {alerts.map(alt => (
              <div
                key={alt.id}
                className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1.5 hover:bg-slate-100/80 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className={`font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    alt.severity === 'critical' ? 'text-red-600' :
                    alt.severity === 'high' ? 'text-amber-600' : 'text-slate-600'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      alt.severity === 'critical' ? 'bg-red-600 animate-pulse' :
                      alt.severity === 'high' ? 'bg-amber-600' : 'bg-slate-500'
                    }`}></span>
                    {alt.severity || 'Alert'}
                  </span>
                  <span className="text-slate-400 font-mono text-[10px]">{alt.timestamp}</span>
                </div>
                <div className="font-bold text-slate-900 text-[13px] leading-snug">
                  {alt.title}
                </div>
                {alt.amount !== undefined && (
                  <div className="text-[12px] font-semibold text-slate-800 font-code">
                    {alt.amount} {alt.currency || alt.network}
                  </div>
                )}
                <div className="text-[11px] font-code text-slate-500 truncate bg-white/70 px-2 py-1 rounded-lg border border-slate-200/60">
                  {alt.walletAddress}
                </div>
                <div className="text-[11px] text-slate-500 flex items-center justify-between pt-1">
                  <span className="font-medium text-slate-700 font-mono text-[10px]">{alt.caseReference}</span>
                  <button
                    onClick={() => {
                      const matched = cases.find(c => c.referenceId === alt.caseReference || c.id === alt.caseId);
                      if (matched) onSelectCase(matched);
                    }}
                    className="text-slate-900 font-bold underline hover:text-slate-700 cursor-pointer text-[11px]"
                  >
                    View Trace
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
