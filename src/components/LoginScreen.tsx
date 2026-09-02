import React, { useState } from 'react';
import { UserProfile } from '../types';
import { availableInvestigators, currentUser } from '../data/mockData';
import { getUserInitials, resolveUserProfile } from '../utils/user';

interface LoginScreenProps {
  onLogin: (profile: UserProfile | { name: string; email: string }) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [selectedPreset, setSelectedPreset] = useState<string>('custom');
  const [name, setName] = useState<string>('Special Agent J. Miller');
  const [email, setEmail] = useState<string>('agent@agency.gov');
  const [password, setPassword] = useState<string>('classified2024');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectPreset = (inv: UserProfile) => {
    setSelectedPreset(inv.email);
    setName(inv.name);
    setEmail(inv.email);
    setPassword('classified2024');
  };

  const handleCustomChange = (field: 'name' | 'email', val: string) => {
    setSelectedPreset('custom');
    if (field === 'name') setName(val);
    if (field === 'email') setEmail(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const resolved = resolveUserProfile(name, email);

    setTimeout(() => {
      setIsLoading(false);
      onLogin(resolved);
    }, 350);
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col items-center justify-center font-['Plus_Jakarta_Sans',sans-serif] relative overflow-hidden bg-pattern p-4">
      {/* Decorative ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[128px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-900 rounded-full mix-blend-screen filter blur-[128px] opacity-20 pointer-events-none" />

      <main className="w-full max-w-[480px] relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2.5 mb-1.5">
            <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center text-white shadow-sm">
              <span 
                className="material-symbols-outlined text-[24px] fill text-white"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                security
              </span>
            </div>
            <h1 className="text-[28px] font-bold tracking-tight text-white leading-tight">
              ChainAttribution
            </h1>
          </div>
          <p className="text-[11px] font-bold text-slate-400 tracking-[0.2em] uppercase">
            Forensic Intelligence Platform // 18 U.S.C. 1030
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white border border-slate-200/80 shadow-2xl rounded-3xl p-7 mb-6 text-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-[18px] font-bold text-slate-900">
                Investigator Authentication
              </h2>
              <p className="text-[12px] text-slate-500">
                Sign in with your federal badge or customized agency credentials.
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-[12px] shadow-xs">
              {getUserInitials(name, email)}
            </div>
          </div>

          {/* Quick Investigator Profiles Selector */}
          <div className="mb-5 pb-4 border-b border-slate-100">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              Select Investigator Badge Profile:
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {availableInvestigators.map(inv => {
                const isSelected = selectedPreset === inv.email;
                return (
                  <button
                    key={inv.email}
                    type="button"
                    onClick={() => handleSelectPreset(inv)}
                    className={`text-left p-2 rounded-xl text-[11px] border transition-all cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100/80 text-slate-700 border-slate-200/70'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-800'
                    }`}>
                      {getUserInitials(inv.name, inv.email)}
                    </div>
                    <div className="truncate">
                      <div className="font-semibold truncate">{inv.name}</div>
                      <div className={`text-[9px] truncate font-mono ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                        {inv.badgeId.split('-')[0]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Name Field */}
            <div>
              <label 
                className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1" 
                htmlFor="name"
              >
                Investigator / Agent Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[18px]">
                    badge
                  </span>
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={e => handleCustomChange('name', e.target.value)}
                  placeholder="e.g. Amira Ben, Special Agent J. Miller"
                  className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-[13px] text-slate-900 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 bg-slate-50 outline-none transition-all focus:bg-white"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label 
                className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1" 
                htmlFor="email"
              >
                Agency Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[18px]">
                    mail
                  </span>
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={e => handleCustomChange('email', e.target.value)}
                  placeholder="agent@agency.gov"
                  className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-[13px] text-slate-900 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 bg-slate-50 outline-none transition-all focus:bg-white"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label 
                  className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider" 
                  htmlFor="password"
                >
                  Clearance PIN / Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-[11px] text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[18px]">
                    lock
                  </span>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-[13px] text-slate-900 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 bg-slate-50 outline-none transition-all focus:bg-white"
                />
              </div>
            </div>

            {/* Sign In Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-2.5 px-4 rounded-xl shadow-xs text-[12px] font-bold tracking-wider uppercase text-white bg-slate-900 hover:bg-slate-800 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all cursor-pointer"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin material-symbols-outlined text-sm">progress_activity</span>
                    Authenticating {name}...
                  </span>
                ) : (
                  <>
                    Sign In As {name || 'Investigator'}
                    <span className="material-symbols-outlined ml-1.5 text-sm">
                      arrow_forward
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Disclaimer */}
        <div className="text-center px-4">
          <span 
            className="material-symbols-outlined text-slate-500 mb-1 block text-xl mx-auto"
          >
            warning
          </span>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            <strong className="text-slate-200">AUTHORIZED PERSONNEL ONLY.</strong> System access is logged and monitored under 18 U.S.C. § 1030 federal criminal statutory regulations.
          </p>
        </div>
      </main>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bento-card bg-white text-slate-900 max-w-sm w-full p-6 shadow-2xl">
            <h3 className="font-bold text-[16px] text-slate-900 mb-2">Password Reset Request</h3>
            {resetSent ? (
              <div className="py-3 text-center">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-2">
                  <span className="material-symbols-outlined text-[24px]">check</span>
                </div>
                <p className="text-[12px] text-slate-600">
                  Recovery token dispatched for badge identity verification.
                </p>
                <button
                  onClick={() => {
                    setShowForgotPassword(false);
                    setResetSent(false);
                  }}
                  className="mt-4 w-full py-2 bg-slate-900 text-white rounded-xl text-[12px] font-semibold hover:bg-slate-800"
                >
                  Return to Sign In
                </button>
              </div>
            ) : (
              <div>
                <p className="text-[12px] text-slate-500 mb-4">
                  Enter your agency email to receive a secure identity verification token.
                </p>
                <input
                  type="email"
                  defaultValue={email}
                  placeholder="agent@agency.gov"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-[13px] mb-4 bg-slate-50 outline-none focus:bg-white focus:border-slate-900"
                />
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => setShowForgotPassword(false)}
                    className="px-3.5 py-2 border border-slate-200 rounded-xl text-[12px] font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setResetSent(true)}
                    className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[12px] font-semibold hover:bg-slate-800"
                  >
                    Send Verification
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
