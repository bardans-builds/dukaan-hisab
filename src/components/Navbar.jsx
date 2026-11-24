import React, { useState } from 'react';
import { 
  Store, 
  RotateCcw, 
  PlusCircle, 
  LayoutDashboard, 
  History, 
  Calendar,
  Globe,
  Lock,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatDate, getTodayDateString } from '../utils/formatters';

export function Navbar({ 
  activeScreen, 
  setActiveScreen, 
  onOpenResetModal, 
  onOpenClosingModal,
  isDayClosed 
}) {
  const { t, language, setLanguage, supportedLanguages } = useLanguage();
  const todayStr = getTodayDateString();

  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const currentLangObj = supportedLanguages.find((l) => l.code === language) || supportedLanguages[0];

  return (
    <header className="sticky top-0 z-30 bg-[#fbf9f4]/95 backdrop-blur border-b border-[#e8e2d5] shadow-2xs">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand / Logo */}
        <div 
          onClick={() => setActiveScreen('dashboard')}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group select-none shrink-0"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-900 flex items-center justify-center text-emerald-100 shadow-md shadow-emerald-950/20 group-hover:bg-emerald-950 transition">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base sm:text-lg text-slate-900 tracking-tight">
                {t('brandName')}
              </span>
              <span className="text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-full bg-emerald-100/80 text-emerald-900 border border-emerald-300">
                {t('demoBadge')}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              {t('brandTagline')}
            </p>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-stone-200/60 p-1 rounded-xl border border-stone-300/60">
          <button
            onClick={() => setActiveScreen('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeScreen === 'dashboard'
                ? 'bg-white text-emerald-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>{t('navDashboard')}</span>
          </button>

          <button
            onClick={() => setActiveScreen('add')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeScreen === 'add'
                ? 'bg-emerald-900 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{t('navAdd')}</span>
          </button>

          <button
            onClick={() => setActiveScreen('history')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeScreen === 'history'
                ? 'bg-white text-emerald-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>{t('navHistory')}</span>
          </button>
        </nav>

        {/* Right Section: Language Selector, Daily Closing, Reset Demo */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Daily Closing Button */}
          <button
            onClick={onOpenClosingModal}
            title={t('closingTitle')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              isDayClosed
                ? 'bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200'
                : 'bg-white text-slate-700 border-stone-200 hover:border-emerald-700 hover:text-emerald-900 shadow-2xs'
            }`}
          >
            {isDayClosed ? (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 stroke-[2.5]" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-amber-700" />
            )}
            <span className="hidden md:inline">{t('navClosing')}</span>
          </button>

          {/* LANGUAGE SELECTOR DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white text-xs font-bold text-slate-700 border border-stone-200 hover:border-emerald-700 transition shadow-2xs cursor-pointer select-none"
              aria-label="Change Language"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-800" />
              <span>{currentLangObj.native}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isLangMenuOpen && (
              <div 
                className="absolute right-0 mt-1.5 w-36 bg-white rounded-2xl shadow-xl border border-stone-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150"
                onClick={() => setIsLangMenuOpen(false)}
              >
                {supportedLanguages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`w-full px-3.5 py-2 text-left text-xs font-bold flex items-center justify-between transition cursor-pointer ${
                      language === l.code
                        ? 'bg-emerald-50 text-emerald-900 font-extrabold'
                        : 'text-slate-700 hover:bg-stone-50'
                    }`}
                  >
                    <span>{l.native}</span>
                    <span className="text-[10px] text-slate-400 uppercase">{l.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reset Demo Button */}
          <button
            onClick={onOpenResetModal}
            title={t('resetModalTitle')}
            className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-amber-900 bg-white hover:bg-amber-50 px-2.5 py-1.5 rounded-xl border border-stone-200 transition shadow-2xs cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('navResetDemo')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
