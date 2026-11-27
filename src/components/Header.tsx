import React from 'react';
import {
  Compass,
  BookOpen,
  Layers,
  FileSpreadsheet,
  Scale,
  BarChart3,
  Award,
  Briefcase,
  DollarSign,
  TrendingUp,
  Building2
} from 'lucide-react';
import { BrandLogo } from './BrandLogo.tsx';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  completedTasksCount: number;
  totalTasksCount: number;
  cashBalance: number;
  netIncome: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  completedTasksCount,
  totalTasksCount,
  cashBalance,
  netIncome
}) => {
  const percentComplete = Math.round((completedTasksCount / Math.max(1, totalTasksCount)) * 100);

  const tabs = [
    { id: 'sop', label: 'Start Here (SOP)', icon: Compass },
    { id: 'sprints', label: 'Scrum Sprints', icon: BookOpen },
    { id: 'workbench', label: 'Journal Workbench', icon: Layers },
    { id: 'ledger', label: 'General Ledger', icon: FileSpreadsheet },
    { id: 'trial-balance', label: 'Trial Balance', icon: Scale },
    { id: 'financials', label: 'Financial Statements', icon: BarChart3 },
    { id: 'capstone', label: 'MEC Capstone', icon: Award },
    { id: 'jobs', label: 'Apply for Roles', icon: Briefcase }
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md bg-opacity-95 print:hidden">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Logo and Company */}
        <div className="flex items-center space-x-3">
          <BrandLogo className="w-10 h-10 shrink-0 shadow-lg shadow-indigo-500/20" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-base sm:text-lg text-white tracking-tight">LedgerCraft US</span>
              <span className="px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded-full bg-indigo-900/60 text-indigo-300 border border-indigo-700/50">
                US GAAP & Tax Lab
              </span>
            </div>
            <div className="flex items-center space-x-1 text-[11px] sm:text-xs text-slate-400">
              <Building2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="truncate max-w-[240px] sm:max-w-none">
                Simulating: <strong>Apex Cloud Technologies Inc.</strong> (DE C-Corp)
              </span>
            </div>
          </div>
        </div>

        {/* Real-time Financial Quick Stats */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm">
          <div className="bg-slate-950/70 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Cash</div>
              <div className="font-bold text-emerald-400 text-xs sm:text-sm font-mono">
                ${cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center space-x-2">
            <TrendingUp className={`w-4 h-4 shrink-0 ${netIncome >= 0 ? 'text-indigo-400' : 'text-amber-400'}`} />
            <div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Net Income</div>
              <div className={`font-bold font-mono text-xs sm:text-sm ${netIncome >= 0 ? 'text-indigo-300' : 'text-amber-300'}`}>
                ${netIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          {/* Scrum Sprint Mastery Progress */}
          <div className="hidden md:flex items-center space-x-3 bg-slate-950/70 border border-slate-800 rounded-lg px-3 py-1.5">
            <div className="text-right">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Sprint Progress</div>
              <div className="text-xs font-bold text-slate-200">
                {completedTasksCount} / {totalTasksCount} Tasks ({percentComplete}%)
              </div>
            </div>
            <div className="w-20 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
              <div
                className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full transition-all duration-500"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 flex overflow-x-auto space-x-1 py-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
