import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  ShoppingBag, 
  Receipt, 
  Smartphone, 
  ShieldCheck, 
  Calendar 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { calculateSmallWins } from '../utils/wins';

const ICON_MAP = {
  ShoppingBag,
  Receipt,
  Smartphone,
  ShieldCheck,
  Calendar,
};

export function SmallWins({ transactions }) {
  const { t, language } = useLanguage();
  const wins = calculateSmallWins(transactions, language);

  if (wins.length === 0) return null;

  return (
    <div className="bg-[#fbf9f4] rounded-3xl p-4 sm:p-6 border border-stone-200/90 shadow-2xs space-y-3">
      <div className="flex items-center justify-between pb-1 border-b border-stone-200/60">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center border border-amber-300 shrink-0">
            <Award className="w-4 h-4 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              {t('winsTitle')}
            </h3>
            <p className="text-[11px] text-slate-500">
              {t('winsSubtitle')}
            </p>
          </div>
        </div>

        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
          {wins.length} Active
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
        {wins.map((win) => {
          const IconComp = ICON_MAP[win.icon] || CheckCircle2;
          return (
            <div
              key={win.id}
              className="bg-white rounded-2xl p-3 border border-stone-200 shadow-2xs flex items-start gap-2.5 transition hover:border-emerald-300"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-200 mt-0.5">
                <IconComp className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-bold text-slate-800 block leading-snug">
                  {win.title}
                </span>
                <span className="text-[10px] text-slate-500 block leading-tight mt-0.5">
                  {win.desc}
                </span>
              </div>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
