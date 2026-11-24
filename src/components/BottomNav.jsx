import React from 'react';
import { LayoutDashboard, PlusCircle, History, Lock, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function BottomNav({ activeScreen, setActiveScreen, onOpenClosingModal, isDayClosed }) {
  const { t } = useLanguage();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#fbf9f4]/95 backdrop-blur border-t border-[#e8e2d5] shadow-lg safe-area-pb">
      <div className="grid grid-cols-4 max-w-lg mx-auto">
        {/* Dashboard */}
        <button
          onClick={() => setActiveScreen('dashboard')}
          className={`flex flex-col items-center justify-center py-2 transition cursor-pointer ${
            activeScreen === 'dashboard'
              ? 'text-emerald-900 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutDashboard className={`w-4 h-4 mb-0.5 ${activeScreen === 'dashboard' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[10px] leading-tight truncate px-1">{t('navDashboard')}</span>
        </button>

        {/* Add Transaction */}
        <button
          onClick={() => setActiveScreen('add')}
          className="flex flex-col items-center justify-center py-1 -mt-2.5 group cursor-pointer"
        >
          <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md transition transform group-active:scale-95 ${
            activeScreen === 'add' ? 'bg-emerald-950 ring-4 ring-emerald-100' : 'bg-emerald-900 hover:bg-emerald-950'
          }`}>
            <PlusCircle className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className={`text-[10px] mt-0.5 font-bold ${activeScreen === 'add' ? 'text-emerald-950' : 'text-slate-600'}`}>
            + Add
          </span>
        </button>

        {/* History & Reports */}
        <button
          onClick={() => setActiveScreen('history')}
          className={`flex flex-col items-center justify-center py-2 transition cursor-pointer ${
            activeScreen === 'history'
              ? 'text-emerald-900 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <History className={`w-4 h-4 mb-0.5 ${activeScreen === 'history' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[10px] leading-tight truncate px-1">{t('navHistory')}</span>
        </button>

        {/* Daily Closing */}
        <button
          onClick={onOpenClosingModal}
          className="flex flex-col items-center justify-center py-2 text-slate-500 hover:text-slate-800 transition cursor-pointer relative"
        >
          {isDayClosed ? (
            <ShieldCheck className="w-4 h-4 mb-0.5 text-emerald-700 stroke-[2.5]" />
          ) : (
            <Lock className="w-4 h-4 mb-0.5 text-amber-700" />
          )}
          <span className="text-[10px] leading-tight truncate px-1">{t('navClosing')}</span>
        </button>
      </div>
    </nav>
  );
}
