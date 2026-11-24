import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  History, 
  ArrowUpRight, 
  ArrowDownLeft, 
  AlertCircle,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getAllBusinessComparisons } from '../utils/comparisons';
import { formatCurrency, formatDate } from '../utils/formatters';

export function BusinessComparisons({ transactions }) {
  const { t, language } = useLanguage();
  const comparisons = getAllBusinessComparisons(transactions, language);

  const [activeTab, setActiveTab] = useState('yesterday'); // 'yesterday' | 'fiveDaysAgo' | 'lastYear'

  const activeComparison = comparisons.find((c) => c.id === activeTab) || comparisons[0];
  const compData = activeComparison.data;

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 border border-stone-200/90 shadow-2xs space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-1 border-b border-stone-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-900 text-emerald-100 flex items-center justify-center shrink-0">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
              {t('comparisonsTitle')}
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500">
              {t('comparisonsSubtitle')}
            </p>
          </div>
        </div>

        {/* Comparison Target Tabs */}
        <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl self-start sm:self-auto overflow-x-auto max-w-full">
          {comparisons.map((comp) => {
            const isSelected = activeTab === comp.id;
            const hasData = comp.data.hasData;

            return (
              <button
                key={comp.id}
                onClick={() => setActiveTab(comp.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-emerald-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{t(comp.key)}</span>
                <span className={`w-1.5 h-1.5 rounded-full ${hasData ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Body */}
      {compData.hasData ? (
        <div className="space-y-4 pt-1 animate-in fade-in duration-200">
          {/* Plain Language Explanations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {/* Income Comparison Banner */}
            <div className={`p-3.5 rounded-2xl border transition ${
              compData.income.isHigher 
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950' 
                : compData.income.isLower 
                ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                : 'bg-stone-50 border-stone-200 text-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('todayIncome')}
                </span>
                {compData.income.isHigher ? (
                  <TrendingUp className="w-4 h-4 text-emerald-700" />
                ) : compData.income.isLower ? (
                  <TrendingDown className="w-4 h-4 text-amber-700" />
                ) : null}
              </div>
              <p className="text-xs font-semibold leading-relaxed">
                {compData.income.description}
              </p>
              <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-200/60">
                <span>Today: {formatCurrency(compData.income.current)}</span>
                <span>Past: {formatCurrency(compData.income.past)}</span>
              </div>
            </div>

            {/* Expenses Comparison Banner */}
            <div className={`p-3.5 rounded-2xl border transition ${
              compData.expense.isLower 
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950' 
                : compData.expense.isHigher 
                ? 'bg-rose-50/70 border-rose-200 text-rose-950'
                : 'bg-stone-50 border-stone-200 text-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('todayExpenses')}
                </span>
                {compData.expense.isHigher ? (
                  <TrendingUp className="w-4 h-4 text-rose-700" />
                ) : compData.expense.isLower ? (
                  <TrendingDown className="w-4 h-4 text-emerald-700" />
                ) : null}
              </div>
              <p className="text-xs font-semibold leading-relaxed">
                {compData.expense.description}
              </p>
              <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-200/60">
                <span>Today: {formatCurrency(compData.expense.current)}</span>
                <span>Past: {formatCurrency(compData.expense.past)}</span>
              </div>
            </div>

            {/* Profit Comparison Banner */}
            <div className={`p-3.5 rounded-2xl border transition ${
              compData.profit.isHigher 
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950' 
                : compData.profit.isLower 
                ? 'bg-rose-50/70 border-rose-200 text-rose-950'
                : 'bg-stone-50 border-stone-200 text-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('estimatedProfit')}
                </span>
                {compData.profit.isHigher ? (
                  <TrendingUp className="w-4 h-4 text-emerald-700" />
                ) : compData.profit.isLower ? (
                  <TrendingDown className="w-4 h-4 text-rose-700" />
                ) : null}
              </div>
              <p className="text-xs font-semibold leading-relaxed">
                {compData.profit.description}
              </p>
              <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-200/60">
                <span>Today: {formatCurrency(compData.profit.current)}</span>
                <span>Past: {formatCurrency(compData.profit.past)}</span>
              </div>
            </div>
          </div>

          {/* Historical Date Badge Footer */}
          <div className="text-[11px] text-slate-500 flex items-center justify-between px-1">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Comparing Today vs {compData.formattedDate}</span>
            </span>
            <span className="text-emerald-700 font-medium">Historical records verified</span>
          </div>
        </div>
      ) : (
        <div className="bg-stone-50 rounded-2xl p-6 text-center border border-dashed border-stone-300">
          <div className="w-10 h-10 rounded-full bg-stone-200 text-stone-500 mx-auto flex items-center justify-center mb-2">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h4 className="text-xs font-bold text-slate-700">
            {t('compNoData')}
          </h4>
          <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto">
            Comparisons are only displayed when real historical data exists for {compData.formattedDate}.
          </p>
        </div>
      )}
    </div>
  );
}
