import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { getUserInitials } from '../utils/user';

interface SettingsScreenProps {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  user,
  onUpdateUser
}) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [agency, setAgency] = useState(user.agency);
  const [confidenceThreshold, setConfidenceThreshold] = useState(85);
  const [autoFlagMixers, setAutoFlagMixers] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
    setAgency(user.agency);
  }, [user]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name: name.trim() || user.name,
      email: email.trim() || user.email,
      agency: agency.trim() || user.agency
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const currentInitials = getUserInitials(name, email);

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-[28px] font-bold text-slate-900 tracking-tight">
          System &amp; Investigator Settings
        </h1>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Configure agency credentials, evidentiary thresholds, and forensic intelligence rules.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-[13px] flex items-center gap-2.5 shadow-xs">
          <span className="material-symbols-outlined text-[20px] text-emerald-600">check_circle</span>
          <span className="font-medium">Investigator profile and avatar initials updated successfully.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card with Live Initials Badge */}
        <div className="bento-card p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-[18px] font-bold text-slate-900">
                Investigator Identity &amp; Clearance
              </h3>
              <p className="text-[12px] text-slate-500 mt-0.5">
                Avatar initials and signature are dynamically generated from your active profile.
              </p>
            </div>

            {/* Live Badge Preview */}
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 px-3.5 py-2 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-[14px] shadow-xs">
                {currentInitials}
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Badge Initials</div>
                <div className="text-[13px] font-bold text-slate-900">{currentInitials}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                Full Name &amp; Title
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Amira Ben or Special Agent Amira"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] bg-slate-50 outline-none focus:bg-white focus:border-slate-900"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Initials will reflect: <strong>{currentInitials}</strong>
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                Agency Email (.gov)
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] bg-slate-50 outline-none focus:bg-white focus:border-slate-900"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                Federal Agency / Division
              </label>
              <input
                type="text"
                value={agency}
                onChange={e => setAgency(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] bg-slate-50 outline-none focus:bg-white focus:border-slate-900"
              />
            </div>
          </div>
        </div>

        {/* Forensic Thresholds */}
        <div className="bento-card p-6 space-y-5">
          <h3 className="text-[18px] font-bold text-slate-900 border-b border-slate-100 pb-3">
            Heuristic Attribution Engine Rules
          </h3>

          <div className="space-y-4 text-[13px]">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="font-semibold text-slate-900">
                  Minimum VASP Attribution Confidence Threshold: {confidenceThreshold}%
                </label>
                <span className="font-code text-[12px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">{confidenceThreshold}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="99"
                value={confidenceThreshold}
                onChange={e => setConfidenceThreshold(Number(e.target.value))}
                className="w-full accent-slate-900 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 mt-1.5">
                Traces yielding confidence below this score will be labeled as "Unverified Cluster" in evidentiary exports.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoFlagMixers}
                  onChange={e => setAutoFlagMixers(e.target.checked)}
                  className="w-4 h-4 rounded-md text-slate-900 focus:ring-slate-900 cursor-pointer"
                />
                <div>
                  <div className="font-semibold text-slate-900">Automatic OFAC Specially Designated Nationals (SDN) Flagging</div>
                  <div className="text-[11px] text-slate-500">Highlight smart contracts with sanctioned mixing pool associations immediately in red.</div>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-slate-900 text-white text-[12px] font-bold uppercase tracking-wider rounded-xl hover:bg-slate-800 active:scale-[0.98] transition-all shadow-xs"
          >
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};
