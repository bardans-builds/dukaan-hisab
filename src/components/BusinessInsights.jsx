import React from 'react';
import { 
  Lightbulb, 
  TrendingUp, 
  PieChart, 
  Banknote, 
  Smartphone, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { generateBusinessInsights } from '../utils/insights';

export function BusinessInsights({ transactions }) {
  const { t, language } = useLanguage();
  const insights = generateBusinessInsights(transactions, language);

  if (!insights.hasData) {
    return (
      <div className="bg-white rounded-3xl p-5 border border-stone-200/90 shadow-2xs text-center text-xs text-slate-500">
        {insights.message}
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-stone-50 via-white to-emerald-50/30 rounded-3xl p-4 sm:p-6 border border-stone-200/90 shadow-2xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-1 border-b border-stone-200/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-900 flex items-center justify-center shrink-0 border border-amber-500/30">
            <Lightbulb className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
              {t('insightsTitle')}
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500">
              {t('insightsSubtitle')}
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-200">
          Rule-Based Analytics
        </span>
      </div>

      {/* Insight Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Card 1: Top Expense Driver */}
        {insights.topExpense && (
          <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('insightTopExpense')}
                </span>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed font-medium">
                {insights.topExpense.text}
              </p>
            </div>
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Share: {insights.topExpense.percentage}%</span>
              <span className="font-bold text-rose-700">Highest Spender</span>
            </div>
          </div>
        )}

        {/* Card 2: Main Payment Inflow Channel */}
        {insights.paymentMethod && (
          <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full ${insights.paymentMethod.isUpiDominant ? 'bg-blue-500' : 'bg-amber-500'}`} />
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('insightDominantPayment')}
                </span>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed font-medium">
                {insights.paymentMethod.text}
              </p>
            </div>
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>UPI: {insights.paymentMethod.upiPercent}%</span>
              <span>Cash: {insights.paymentMethod.cashPercent}%</span>
            </div>
          </div>
        )}

        {/* Card 3: Actionable Practical Tip */}
        <div className="bg-emerald-900 text-white rounded-2xl p-4 shadow-sm space-y-1.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                {t('insightActionableTip')}
              </span>
            </div>
            <p className="text-xs text-emerald-50 leading-relaxed">
              {insights.tip}
            </p>
          </div>
          <div className="pt-2 border-t border-emerald-800/80 flex items-center justify-between text-[10px] text-emerald-300">
            <span>Practical Advice</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Honest Rule-Based Disclaimer */}
      <p className="text-[10px] text-slate-400 text-right italic">
        {t('insightRuleDisclaimer')}
      </p>
    </div>
  );
}
