import React from 'react';
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  TrendingUp, 
  TrendingDown, 
  Receipt, 
  PlusCircle, 
  ArrowRight, 
  Banknote, 
  Smartphone,
  Calendar,
  PieChart,
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertOctagon,
  Sparkles
} from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { TransactionItem } from '../components/TransactionItem';
import { BusinessComparisons } from '../components/BusinessComparisons';
import { BusinessInsights } from '../components/BusinessInsights';
import { BusinessPulse } from '../components/BusinessPulse';
import { DukaanStory } from '../components/DukaanStory';
import { SmallWins } from '../components/SmallWins';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, formatDate, getTodayDateString } from '../utils/formatters';
import { getTodayMetrics } from '../utils/storage';

export function DashboardScreen({ 
  transactions, 
  onNavigateToAdd, 
  onNavigateToHistory, 
  onDeleteTransaction,
  onOpenClosingModal,
  closingRecord
}) {
  const { t, language } = useLanguage();
  const todayStr = getTodayDateString();
  const todayMetrics = getTodayMetrics(transactions);

  // Recent transactions sorted by timestamp (newest first)
  const recentTransactions = [...transactions]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5);

  const isProfitPositive = todayMetrics.estimatedProfit >= 0;
  const isDayClosed = Boolean(closingRecord);

  // Calculate Income vs Expense ratios for the chart
  const totalVolume = todayMetrics.totalIncome + todayMetrics.totalExpenses;
  const incomePercent = totalVolume > 0 ? Math.round((todayMetrics.totalIncome / totalVolume) * 100) : 50;
  const expensePercent = totalVolume > 0 ? Math.round((todayMetrics.totalExpenses / totalVolume) * 100) : 50;
  const profitMargin = todayMetrics.totalIncome > 0
    ? ((todayMetrics.estimatedProfit / todayMetrics.totalIncome) * 100).toFixed(1)
    : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Hero Banner & Quick Action */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-900 rounded-3xl p-5 sm:p-7 text-white shadow-xl relative overflow-hidden border border-emerald-800/40">
        {/* Subtle decorative shapes */}
        <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-emerald-500/10 pointer-events-none blur-xl" />
        <div className="absolute right-28 -bottom-12 w-36 h-36 rounded-full bg-amber-500/10 pointer-events-none blur-lg" />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-800/90 text-emerald-100 border border-emerald-700/60 shadow-2xs">
                <Calendar className="w-3.5 h-3.5 text-emerald-300" />
                {formatDate(todayStr, language, true)} ({formatDate(todayStr, language, false)})
              </span>
              <span className="text-xs text-emerald-300/90 font-medium">
                {t('liveHisabBadge')}
              </span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white">
              {t('dashHeroTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200/90 mt-1 max-w-xl">
              {t('dashHeroSubtitle')}
            </p>
          </div>

          {/* Primary Quick Action Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onNavigateToAdd}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white text-emerald-950 hover:bg-emerald-50 active:scale-[0.98] font-black text-xs sm:text-sm shadow-lg transition cursor-pointer group"
            >
              <PlusCircle className="w-4 h-4 text-emerald-700 group-hover:scale-110 transition-transform stroke-[2.5]" />
              <span>{t('addTransactionBtn')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* DISTINCTIVE EXPERIENCE 1: BUSINESS PULSE */}
      <BusinessPulse transactions={transactions} onNavigateToAdd={onNavigateToAdd} />

      {/* DISTINCTIVE EXPERIENCE 2: TODAY'S DUKAAN STORY */}
      <DukaanStory transactions={transactions} onNavigateToAdd={onNavigateToAdd} />

      {/* Daily Closing Quick Status Strip */}
      <div className={`rounded-2xl p-3.5 sm:p-4 border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        isDayClosed
          ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
          : 'bg-amber-50/80 border-amber-300 text-amber-950'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
            isDayClosed 
              ? 'bg-emerald-200/80 text-emerald-900 border-emerald-300' 
              : 'bg-amber-200/80 text-amber-900 border-amber-300'
          }`}>
            {isDayClosed ? (
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            ) : (
              <Lock className="w-5 h-5 stroke-[2]" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-bold">
                {isDayClosed ? t('closingStatusClosed') : t('closingStatusOpen')}
              </span>
              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                isDayClosed ? 'bg-emerald-200 text-emerald-900 border-emerald-400' : 'bg-amber-200 text-amber-950 border-amber-400'
              }`}>
                {isDayClosed ? 'VERIFIED' : 'PENDING CLOSING'}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5">
              {isDayClosed 
                ? `${t('closingTimestampPrefix')} ${closingRecord.closedAtTime}`
                : t('closingSubtitle')}
            </p>
          </div>
        </div>

        <button
          onClick={onOpenClosingModal}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
            isDayClosed
              ? 'bg-emerald-800 text-white hover:bg-emerald-900 shadow-2xs'
              : 'bg-amber-900 text-white hover:bg-amber-950 shadow-2xs'
          }`}
        >
          {t('closingBtnOpenModal')}
        </button>
      </div>

      {/* Financial KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Today's Income */}
        <StatCard
          title={t('todayIncome')}
          value={formatCurrency(todayMetrics.totalIncome)}
          icon={ArrowDownLeft}
          variant="emerald"
          badgeText={t('ratioIncome')}
          subtext={`Cash: ${formatCurrency(todayMetrics.cashIncome)} • UPI: ${formatCurrency(todayMetrics.upiIncome)}`}
        />

        {/* Card 2: Today's Expenses */}
        <StatCard
          title={t('todayExpenses')}
          value={formatCurrency(todayMetrics.totalExpenses)}
          icon={ArrowUpRight}
          variant="rose"
          badgeText={t('ratioExpense')}
          subtext={`Cash: ${formatCurrency(todayMetrics.cashExpense)} • UPI: ${formatCurrency(todayMetrics.upiExpense)}`}
        />

        {/* Card 3: Estimated Profit with Clear Legal / Audit Disclaimer */}
        <StatCard
          title={isProfitPositive ? t('estimatedProfit') : t('netLoss')}
          value={formatCurrency(todayMetrics.estimatedProfit)}
          icon={isProfitPositive ? TrendingUp : TrendingDown}
          variant={isProfitPositive ? 'emerald' : 'rose'}
          badgeText={isProfitPositive ? t('profitBadge') : t('lossBadge')}
          subtext={`${isProfitPositive ? '+' : ''}${profitMargin}% ${t('profitMargin')}`}
        />

        {/* Card 4: Total Transactions */}
        <StatCard
          title={t('totalTransactions')}
          value={todayMetrics.transactionCount}
          icon={Receipt}
          variant="indigo"
          badgeText={`${transactions.length} ${t('allTime')}`}
          subtext={t('clickForHistory')}
          onClick={onNavigateToHistory}
        />
      </div>

      {/* Mandatory Disclaimer Label */}
      <p className="text-[11px] text-slate-500 italic px-1">
        {t('profitFormulaNote')}
      </p>

      {/* Income vs Expense Simple Visual Ratio Chart */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/90 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-200/60">
              <PieChart className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t('ratioTitle')}
              </h2>
              <span className="text-[11px] text-slate-500 font-normal">
                {t('ratioSubtitle')}
              </span>
            </div>
          </div>

          {/* Profit / Loss Status Pill */}
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
            isProfitPositive 
              ? 'bg-emerald-50 text-emerald-900 border-emerald-300' 
              : 'bg-rose-50 text-rose-900 border-rose-300'
          }`}>
            {isProfitPositive ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
            ) : (
              <AlertOctagon className="w-3.5 h-3.5 text-rose-700" />
            )}
            <span>
              {isProfitPositive 
                ? `${t('netProfitLabel')}: +${profitMargin}% (${formatCurrency(todayMetrics.estimatedProfit)})` 
                : `${t('netDeficitLabel')}: -${formatCurrency(Math.abs(todayMetrics.estimatedProfit))}`}
            </span>
          </div>
        </div>

        {/* Visual Progress Bar Ratio */}
        {totalVolume > 0 ? (
          <div className="space-y-2 pt-1">
            <div className="h-4 w-full bg-stone-100 rounded-full overflow-hidden flex shadow-inner border border-stone-200/60">
              <div 
                style={{ width: `${incomePercent}%` }} 
                className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-500 relative cursor-pointer"
                title={`${t('ratioIncome')}: ${incomePercent}% (${formatCurrency(todayMetrics.totalIncome)})`}
              />
              <div 
                style={{ width: `${expensePercent}%` }} 
                className="bg-rose-600 hover:bg-rose-700 transition-all duration-500 relative cursor-pointer"
                title={`${t('ratioExpense')}: ${expensePercent}% (${formatCurrency(todayMetrics.totalExpenses)})`}
              />
            </div>

            {/* Labels under the bar */}
            <div className="flex items-center justify-between text-xs pt-1">
              <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                <span>{t('ratioIncome')}: {formatCurrency(todayMetrics.totalIncome)} ({incomePercent}%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-rose-800 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block" />
                <span>{t('ratioExpense')}: {formatCurrency(todayMetrics.totalExpenses)} ({expensePercent}%)</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-4 text-center text-xs text-slate-500 bg-stone-50 rounded-2xl border border-stone-200/60">
            {t('noTransactionsToday')}
          </div>
        )}
      </div>

      {/* Cash vs UPI Payment Breakdown */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/90 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider">
              {t('paymentMethodsTitle')}
            </h2>
            <span className="text-[11px] text-slate-500 font-normal hidden sm:inline">
              ({t('paymentMethodsSubtitle')})
            </span>
          </div>
          <span className="text-[11px] text-emerald-900 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-300">
            Cash & Bank Split
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Cash Box */}
          <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                <Banknote className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-amber-950 block">{t('cashInCounter')}</span>
                <span className="text-[11px] text-amber-800 block">
                  {t('inflow')}: {formatCurrency(todayMetrics.cashIncome)} • {t('outflow')}: {formatCurrency(todayMetrics.cashExpense)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block">{t('netCash')}</span>
              <span className="text-base font-black text-amber-950">
                {formatCurrency(todayMetrics.totalCash)}
              </span>
            </div>
          </div>

          {/* UPI Box */}
          <div className="bg-blue-50/70 border border-blue-200/90 rounded-2xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-950 block">{t('upiInBank')}</span>
                <span className="text-[11px] text-blue-800 block">
                  {t('inflow')}: {formatCurrency(todayMetrics.upiIncome)} • {t('outflow')}: {formatCurrency(todayMetrics.upiExpense)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block">{t('netUPI')}</span>
              <span className="text-base font-black text-blue-950">
                {formatCurrency(todayMetrics.totalUPI)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* DISTINCTIVE EXPERIENCE 4: MEANINGFUL SMALL WINS */}
      <SmallWins transactions={transactions} />

      {/* FEATURE 3: BUSINESS COMPARISONS */}
      <BusinessComparisons transactions={transactions} />

      {/* FEATURE 4: BUSINESS INSIGHTS */}
      <BusinessInsights transactions={transactions} />

      {/* Recent Transactions Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              {t('recentTransactions')}
            </h2>
            <p className="text-xs text-slate-500">{t('recentTransactionsSubtitle')}</p>
          </div>

          <button
            onClick={onNavigateToHistory}
            className="flex items-center gap-1 text-xs sm:text-sm font-bold text-emerald-900 hover:text-emerald-950 transition group cursor-pointer"
          >
            <span>{t('viewAll')} ({transactions.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-stone-200 text-center">
            <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 mx-auto flex items-center justify-center mb-3">
              <Receipt className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-800">{t('noRecentTransactions')}</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              {t('noRecentSubtitle')}
            </p>
            <button
              onClick={onNavigateToAdd}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-900 text-white font-bold text-xs hover:bg-emerald-950 transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('addFirstTransaction')}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {recentTransactions.map((tx) => (
              <TransactionItem
                key={tx.id}
                transaction={tx}
                onDelete={onDeleteTransaction}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
