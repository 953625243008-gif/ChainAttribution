import React, { useState } from 'react';
import { UserProfile, CaseInvestigation } from '../types';
import { getUserInitials } from '../utils/user';

interface TopNavbarProps {
  user: UserProfile;
  cases: CaseInvestigation[];
  onSelectCase: (caseItem: CaseInvestigation) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenNewTrace: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  user,
  cases,
  onSelectCase,
  searchQuery,
  onSearchChange,
  onOpenNewTrace
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'High-Risk Node Convergence',
      desc: 'Case CA-2023-891A: Hop 3 mapped to OFAC-designated mixer pool.',
      time: '12m ago',
      unread: true,
      risk: 'high'
    },
    {
      id: 2,
      title: 'VASP Identification Confirmed',
      desc: 'Target deposit cluster attributed to Binance Hot Wallet #14 (94% confidence).',
      time: '45m ago',
      unread: true,
      risk: 'info'
    },
    {
      id: 3,
      title: 'Subpoena Packet Ready',
      desc: 'Exportable evidentiary packet generated for Lazarus_Nexus investigation.',
      time: '2h ago',
      unread: false,
      risk: 'neutral'
    }
  ];

  const searchResults = searchQuery.trim()
    ? cases.filter(
        c =>
          c.caseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.referenceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.targetAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.attribution.vaspName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <header className="h-16 fixed top-0 left-[260px] right-0 bg-white/90 backdrop-blur-md border-b border-slate-200/80 flex justify-between items-center px-8 z-30 shadow-xs">
        {/* Global Search Input */}
        <div className="flex-1 flex items-center max-w-lg relative">
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px] pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder="Search wallets, hashes, cases..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 text-[13px] text-slate-900 placeholder-slate-400 transition-all outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>

          {/* Live Search Quick Results Dropdown */}
          {searchQuery && (
            <div className="absolute top-12 left-0 right-0 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 max-h-80 overflow-y-auto">
              <div className="px-3.5 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Matching Investigations ({searchResults.length})
              </div>
              {searchResults.length > 0 ? (
                searchResults.map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectCase(item);
                      onSearchChange('');
                    }}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 flex items-center gap-1.5">
                        <span>{item.caseName}</span>
                        <span className="text-[11px] text-slate-500 font-normal font-code">
                          ({item.referenceId})
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-code truncate max-w-sm">
                        {item.targetAddress}
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-900">
                      {item.network}
                    </span>
                  </button>
                ))
              ) : (
                <div className="px-3 py-4 text-center text-[12px] text-slate-500">
                  No matching cases found for "{searchQuery}".
                  <button
                    onClick={() => {
                      onOpenNewTrace();
                      onSearchChange('');
                    }}
                    className="block mx-auto mt-2 text-slate-900 font-semibold underline text-[12px]"
                  >
                    Initiate new trace with this address
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right utility icons */}
        <div className="flex items-center gap-3 text-slate-600 relative">
          {/* Notifications button */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowHelp(false);
              }}
              title="Forensic Alerts"
              className="p-2 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors relative"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full ring-2 ring-white"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl py-3 z-50">
                <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-[13px] font-bold text-slate-900">Active Alerts</span>
                  <span className="text-[10px] font-bold bg-red-50 text-red-700 px-2 py-0.5 rounded-full">
                    2 Unread
                  </span>
                </div>
                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className="p-3 hover:bg-slate-50 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between gap-1">
                        <span className="text-[12px] font-semibold text-slate-900">{n.title}</span>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">{n.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-2 px-3 border-t border-slate-100 text-center">
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="text-[11px] font-semibold text-slate-500 hover:text-slate-900"
                  >
                    Close Notification Center
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Help Button */}
          <div className="relative">
            <button
              onClick={() => {
                setShowHelp(!showHelp);
                setShowNotifications(false);
              }}
              title="Help & Forensic Protocols"
              className="p-2 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">help_outline</span>
            </button>

            {showHelp && (
              <div className="absolute right-0 top-12 w-88 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 z-50 text-[12px]">
                <div className="font-bold text-[14px] text-slate-900 mb-1 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  Forensic Standard Operating Procedures
                </div>
                <p className="text-slate-500 text-[11px] mb-3 leading-relaxed">
                  ChainAttribution adheres to federal evidentiary standards for blockchain heuristics and VASP cluster attribution.
                </p>
                <div className="space-y-2 text-slate-900">
                  <div className="p-2.5 bg-slate-50 rounded-xl text-[11px]">
                    <strong>1. Multi-Hop Heuristics:</strong> UTXO clustering and peel-chain detection are calculated deterministically across verified node sets.
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl text-[11px]">
                    <strong>2. VASP Subpoena Requests:</strong> Centralized exchange clusters include verifiable hot-wallet signatures for legal summons preparation.
                  </div>
                </div>
                <button
                  onClick={() => setShowHelp(false)}
                  className="mt-3 w-full py-1.5 bg-slate-900 text-white text-[11px] font-semibold rounded-xl"
                >
                  Got It
                </button>
              </div>
            )}
          </div>

          {/* Profile Avatar Button with Name */}
          <button
            onClick={() => setShowProfileModal(true)}
            title="Analyst Profile"
            className="p-1 pl-2 pr-2.5 hover:bg-slate-100/90 rounded-xl transition-all flex items-center gap-2 border border-slate-200/70 bg-white/80 cursor-pointer shadow-2xs"
          >
            <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-[11px] flex-shrink-0">
              {getUserInitials(user.name, user.email)}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-[12px] font-bold text-slate-900 leading-tight truncate max-w-[140px]">
                {user.name}
              </span>
              <span className="text-[9px] text-slate-400 font-mono leading-none">
                {user.badgeId?.split('-')[0] || 'AUTHORIZED'}
              </span>
            </div>
          </button>
        </div>
      </header>

      {/* Profile Detail Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-[16px]">
                  {getUserInitials(user.name, user.email)}
                </div>
                <div>
                  <h3 className="font-bold text-[16px] text-slate-900">{user.name}</h3>
                  <p className="text-[12px] text-slate-500">{user.email}</p>
                </div>
              </div>
              <button
                onClick={() => setShowProfileModal(false)}
                className="text-slate-400 hover:text-slate-900"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="py-4 space-y-3 text-[13px]">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Badge ID:</span>
                <span className="font-code font-semibold">{user.badgeId}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Agency:</span>
                <span className="font-medium text-right">{user.agency}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Security Authorization:</span>
                <span className="font-medium text-emerald-600">{user.clearanceLevel}</span>
              </div>
            </div>

            <div className="mt-2 flex justify-end">
              <button
                onClick={() => setShowProfileModal(false)}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[12px] font-semibold"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
