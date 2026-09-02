import React from 'react';
import { ScreenView, UserProfile } from '../types';
import { getUserInitials } from '../utils/user';

interface SidebarProps {
  currentScreen: ScreenView;
  onNavigate: (screen: ScreenView) => void;
  onLogout: () => void;
  user: UserProfile;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentScreen,
  onNavigate,
  onLogout,
  user
}) => {
  return (
    <aside className="w-[260px] h-screen fixed left-0 top-0 border-r border-slate-200/80 bg-white/90 backdrop-blur-md flex flex-col py-6 px-4 z-40 select-none shadow-[1px_0_10px_rgba(0,0,0,0.02)]">
      {/* Brand Header */}
      <div 
        onClick={() => onNavigate('dashboard')}
        className="mb-7 flex items-center gap-3 px-2 cursor-pointer hover:opacity-85 transition-opacity"
      >
        <div className="w-9 h-9 rounded-xl bg-[#0F172A] flex items-center justify-center text-white shadow-sm flex-shrink-0">
          <span className="material-symbols-outlined text-[20px] fill" style={{ fontVariationSettings: "'FILL' 1" }}>
            security
          </span>
        </div>
        <div>
          <div className="text-[17px] font-bold text-slate-900 tracking-tight leading-tight">
            ChainAttribution
          </div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Forensic Intelligence
          </div>
        </div>
      </div>

      {/* New Investigation Button */}
      <button
        onClick={() => onNavigate('new-investigation')}
        className="w-full flex items-center justify-center gap-2 bg-[#0F172A] text-white py-2.5 px-4 rounded-xl text-[13px] font-semibold hover:bg-slate-800 active:scale-[0.98] transition-all shadow-sm mb-6"
      >
        <span className="material-symbols-outlined text-[18px]">add</span>
        <span>New Investigation</span>
      </button>

      {/* Primary Navigation Links */}
      <nav className="flex-1 space-y-1.5">
        <button
          onClick={() => onNavigate('dashboard')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left ${
            currentScreen === 'dashboard'
              ? 'bg-slate-100 text-slate-900 font-semibold shadow-xs'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[20px] ${currentScreen === 'dashboard' ? 'fill text-slate-900' : 'text-slate-500'}`}
            style={currentScreen === 'dashboard' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            dashboard
          </span>
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => onNavigate('cases')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left ${
            currentScreen === 'cases' || currentScreen === 'wallet-trace'
              ? 'bg-slate-100 text-slate-900 font-semibold shadow-xs'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[20px] ${currentScreen === 'cases' || currentScreen === 'wallet-trace' ? 'fill text-slate-900' : 'text-slate-500'}`}
            style={currentScreen === 'cases' || currentScreen === 'wallet-trace' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            work
          </span>
          <span>Cases</span>
        </button>

        <button
          onClick={() => onNavigate('reports')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left ${
            currentScreen === 'reports'
              ? 'bg-slate-100 text-slate-900 font-semibold shadow-xs'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[20px] ${currentScreen === 'reports' ? 'fill text-slate-900' : 'text-slate-500'}`}
            style={currentScreen === 'reports' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            assessment
          </span>
          <span>Reports</span>
        </button>

        <button
          onClick={() => onNavigate('tools')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left ${
            currentScreen === 'tools'
              ? 'bg-slate-100 text-slate-900 font-semibold shadow-xs'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[20px] ${currentScreen === 'tools' ? 'fill text-slate-900' : 'text-slate-500'}`}
            style={currentScreen === 'tools' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            build
          </span>
          <span>Tools</span>
        </button>

        <button
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left ${
            currentScreen === 'settings'
              ? 'bg-slate-100 text-slate-900 font-semibold shadow-xs'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[20px] ${currentScreen === 'settings' ? 'fill text-slate-900' : 'text-slate-500'}`}
            style={currentScreen === 'settings' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            settings
          </span>
          <span>Settings</span>
        </button>
      </nav>

      {/* Bottom Profile Section */}
      <div className="mt-auto pt-4 border-t border-slate-200/80 flex items-center justify-between">
        <div 
          onClick={() => onNavigate('settings')}
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 flex-shrink-0 font-bold text-[12px]">
            {getUserInitials(user.name, user.email)}
          </div>
          <div className="flex flex-col">
            <span className="text-[13px] font-semibold text-slate-900 truncate max-w-[130px]">
              {user.name}
            </span>
            <span className="text-[10px] text-slate-500 truncate max-w-[130px]">
              {user.email}
            </span>
          </div>
        </div>
        <button
          onClick={onLogout}
          title="Sign Out"
          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
        </button>
      </div>
    </aside>
  );
};
