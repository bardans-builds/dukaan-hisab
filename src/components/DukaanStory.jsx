import React, { useState } from 'react';
import { 
  BookOpen, 
  ArrowDownLeft, 
  ArrowUpRight, 
  TrendingUp, 
  TrendingDown, 
  Banknote, 
  Smartphone, 
  AlertCircle,
  Sparkles,
  ChevronRight,
  HelpCircle,
  Eye
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { generateTodayDukaanStory } from '../utils/story';
import { formatCurrency } from '../utils/formatters';

export function DukaanStory({ transactions, onNavigateToAdd }) {
  const { t, language } = useLanguage();
  const story = generateTodayDukaanStory(transactions, language);

  const [activeStoryCard, setActiveStoryCard] = useState('summary'); // 'summary' | 'earnings' | 'spending' | 'channels'

  if (!story.hasData) {
    return (
      <div className="bg-[#fbf9f4] rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
          <BookOpen className="w-6 h-6" />
        </div>
        <h3 className="text-base font-extrabold text-slate-900">{story.headline}</h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
          {story.paragraph}
        </p>
        <button
          onClick={onNavigateToAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-900 text-white font-extrabold text-xs hover:bg-emerald-950 transition cursor-pointer shadow-md"
        >
          <Sparkles className="w-4 h-4 text-emerald-300" />
          <span>{t('addFirstTransaction')}</span>
        </button>
      </div>
    );
  }

  const isProfit = story.metrics.estimatedProfit >= 0;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-stone-200/90 shadow-2xs space-y-5">
      {/* Story Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100/80 text-emerald-900 flex items-center justify-center border border-emerald-300/80 shrink-0 shadow-2xs">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{t('storyTitle')}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300">
                Daily Companion
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              {t('storySubtitle')}
            </p>
          </div>
        </div>

        <span className="text-[11px] font-bold text-slate-400 hidden sm:inline">
          Day Flow
        </span>
      </div>

      {/* Main Narrative Lead Paragraph */}
      <div className="bg-[#fcfbf7] rounded-2xl p-4 sm:p-5 border border-stone-200/80 space-y-3 relative overflow-hidden">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
            <span className="font-bold text-slate-900">{story.incomeNarrative} </span>
            <span className="text-slate-700">{story.expenseNarrative} </span>
            <span className={`font-bold ${isProfit ? 'text-emerald-850' : 'text-rose-850'}`}>
              {story.profitNarrative}
            </span>
          </p>
        </div>

        <div className="flex items-start gap-3 pt-2 border-t border-stone-200/60">
          <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 shrink-0" />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {story.paymentNarrative}
          </p>
        </div>

        {story.trendNarrative && (
          <div className="flex items-start gap-3 pt-2 border-t border-stone-200/60">
            <div className="w-2 h-2 rounded-full bg-amber-600 mt-2 shrink-0" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-800">{story.trendNarrative}</span>
            </p>
          </div>
        )}
      </div>

      {/* Narrative Sequence Story Blocks (Visual Journey) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Block 1: What the shop earned */}
        <div className="bg-emerald-50/60 rounded-2xl p-4 border border-emerald-200/80 space-y-1.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-emerald-950 mb-1">
              <span>{t('storyEarned')}</span>
              <ArrowDownLeft className="w-4 h-4 text-emerald-700 stroke-[2.5]" />
            </div>
            <div className="text-xl font-black text-emerald-900">
              +{formatCurrency(story.metrics.totalIncome)}
            </div>
          </div>
          <p className="text-[11px] text-emerald-800/90 pt-1 border-t border-emerald-200/60">
            Cash: {formatCurrency(story.metrics.cashIncome)} • UPI: {formatCurrency(story.metrics.upiIncome)}
          </p>
        </div>

        {/* Block 2: What the shop spent */}
        <div className="bg-rose-50/60 rounded-2xl p-4 border border-rose-200/80 space-y-1.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-rose-950 mb-1">
              <span>{t('storySpent')}</span>
              <ArrowUpRight className="w-4 h-4 text-rose-700 stroke-[2.5]" />
            </div>
            <div className="text-xl font-black text-rose-900">
              -{formatCurrency(story.metrics.totalExpenses)}
            </div>
          </div>
          <p className="text-[11px] text-rose-800/90 pt-1 border-t border-rose-200/60">
            Cash: {formatCurrency(story.metrics.cashExpense)} • UPI: {formatCurrency(story.metrics.upiExpense)}
          </p>
        </div>

        {/* Block 3: Estimated Daily Profit / Loss */}
        <div className={`rounded-2xl p-4 border space-y-1.5 flex flex-col justify-between ${
          isProfit 
            ? 'bg-emerald-100/60 border-emerald-300 text-emerald-950' 
            : 'bg-rose-100/60 border-rose-300 text-rose-950'
        }`}>
          <div>
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-1">
              <span>{t('storyResult')}</span>
              {isProfit ? <TrendingUp className="w-4 h-4 text-emerald-800 stroke-[2.5]" /> : <TrendingDown className="w-4 h-4 text-rose-800 stroke-[2.5]" />}
            </div>
            <div className={`text-xl font-black ${isProfit ? 'text-emerald-950' : 'text-rose-950'}`}>
              {formatCurrency(story.metrics.estimatedProfit)}
            </div>
          </div>
          <p className="text-[11px] opacity-80 pt-1 border-t border-current/20">
            {isProfit ? t('profitBadge') : t('lossBadge')} • Income − Expenses
          </p>
        </div>
      </div>

      {/* Focus / Attention Callout */}
      {story.attentionNarrative && (
        <div className="bg-amber-50/70 border border-amber-300/80 rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-200 text-amber-900 flex items-center justify-center shrink-0">
            <AlertCircle className="w-4 h-4 stroke-[2.2]" />
          </div>
          <div className="text-xs">
            <span className="font-bold text-amber-950 block">{t('storyAttention')}:</span>
            <span className="text-amber-900">{story.attentionNarrative}</span>
          </div>
        </div>
      )}
    </div>
  );
}
