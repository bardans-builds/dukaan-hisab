import React from 'react';
import { Activity, CheckCircle2, AlertTriangle, HelpCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { calculateBusinessPulse } from '../utils/pulse';

export function BusinessPulse({ transactions, onNavigateToAdd }) {
  const { t, language } = useLanguage();
  const pulse = calculateBusinessPulse(transactions, language);

  const styleConfigs = {
    doing_well: {
      containerBg: 'bg-gradient-to-r from-emerald-950/95 via-emerald-900 to-emerald-900 text-white border-emerald-800/60',
      badgeBg: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
      iconBg: 'bg-emerald-500/20 text-emerald-300',
      icon: CheckCircle2,
      accentText: 'text-emerald-200',
    },
    needs_attention: {
      containerBg: 'bg-gradient-to-r from-amber-950 via-amber-900 to-amber-900 text-white border-amber-800/60',
      badgeBg: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
      iconBg: 'bg-amber-500/20 text-amber-300',
      icon: AlertTriangle,
      accentText: 'text-amber-200',
    },
    records_incomplete: {
      containerBg: 'bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white border-slate-800',
      badgeBg: 'bg-blue-500/20 text-blue-200 border-blue-400/40',
      iconBg: 'bg-blue-500/20 text-blue-300',
      icon: HelpCircle,
      accentText: 'text-blue-200',
    },
  };

  const style = styleConfigs[pulse.status] || styleConfigs.doing_well;
  const StatusIcon = style.icon;

  return (
    <div className={`rounded-3xl p-5 sm:p-6 border shadow-xl relative overflow-hidden transition-all ${style.containerBg}`}>
      {/* Subtle background glow */}
      <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/5 pointer-events-none blur-xl" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>{t('pulseTitle')}</span>
            </span>

            {/* Living Pulse Badge */}
            <span className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-black border ${style.badgeBg}`}>
              <span className="w-2 h-2 rounded-full bg-current animate-ping" />
              <span>{pulse.label}</span>
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-black tracking-tight text-white leading-snug">
            {pulse.headline}
          </h3>

          <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-2xl">
            {pulse.explanation}
          </p>
        </div>

        {pulse.status === 'records_incomplete' && (
          <button
            onClick={onNavigateToAdd}
            className="self-start sm:self-center px-4 py-2.5 rounded-2xl bg-white text-slate-900 font-extrabold text-xs shadow-lg hover:bg-slate-100 transition flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>{t('addTransactionBtn')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
