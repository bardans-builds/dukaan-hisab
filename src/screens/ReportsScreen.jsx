import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  Search, 
  Calendar, 
  ArrowDownLeft, 
  ArrowUpRight, 
  TrendingUp, 
  TrendingDown, 
  Receipt, 
  X, 
  RotateCcw,
  PlusCircle,
  CalendarDays
} from 'lucide-react';
import { TransactionItem } from '../components/TransactionItem';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, formatDate, getTodayDateString, getYesterdayDateString } from '../utils/formatters';
import { calculateFinancialMetrics } from '../utils/storage';

export function ReportsScreen({ transactions, onNavigateToAdd, onDeleteTransaction }) {
  const { t, language } = useLanguage();
  const todayStr = getTodayDateString();
  const yesterdayStr = getYesterdayDateString();

  // Filters State
  const [typeFilter, setTypeFilter] = useState('ALL'); // 'ALL' | 'INCOME' | 'EXPENSE'
  const [dateFilter, setDateFilter] = useState('ALL'); // 'ALL' | 'TODAY' | 'YESTERDAY' | 'LAST7' | 'CUSTOM'
  const [customDate, setCustomDate] = useState(todayStr);
  const [paymentFilter, setPaymentFilter] = useState('ALL'); // 'ALL' | 'CASH' | 'UPI'
  const [searchQuery, setSearchQuery] = useState('');

  // Date range calculation
  const isDateInFilter = (txDate) => {
    if (dateFilter === 'ALL') return true;
    if (dateFilter === 'TODAY') return txDate === todayStr;
    if (dateFilter === 'YESTERDAY') return txDate === yesterdayStr;
    if (dateFilter === 'CUSTOM') return txDate === customDate;
    if (dateFilter === 'LAST7') {
      const txTimestamp = new Date(txDate).getTime();
      const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      return txTimestamp >= sevenDaysAgo;
    }
    return true;
  };

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        if (typeFilter !== 'ALL' && tx.type !== typeFilter) return false;
        if (!isDateInFilter(tx.date)) return false;
        if (paymentFilter !== 'ALL' && tx.paymentMethod !== paymentFilter) return false;

        if (searchQuery.trim() !== '') {
          const query = searchQuery.toLowerCase();
          const matchCategory = tx.category.toLowerCase().includes(query);
          const matchDesc = (tx.description || '').toLowerCase().includes(query);
          if (!matchCategory && !matchDesc) return false;
        }

        return true;
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [transactions, typeFilter, dateFilter, customDate, paymentFilter, searchQuery]);

  // Dynamic calculations for the filtered set
  const filteredMetrics = useMemo(() => {
    return calculateFinancialMetrics(filteredTransactions);
  }, [filteredTransactions]);

  const isProfitPositive = filteredMetrics.estimatedProfit >= 0;

  // Group filtered transactions by date
  const groupedTransactions = useMemo(() => {
    const groups = {};
    filteredTransactions.forEach((tx) => {
      const dateKey = tx.date;
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(tx);
    });

    // Sort group keys in descending order (latest dates first)
    const sortedDateKeys = Object.keys(groups).sort((a, b) => b.localeCompare(a));
    return sortedDateKeys.map((dateKey) => {
      const items = groups[dateKey];
      const dayMetrics = calculateFinancialMetrics(items);
      return {
        date: dateKey,
        items,
        dayMetrics,
      };
    });
  }, [filteredTransactions]);

  const resetFilters = () => {
    setTypeFilter('ALL');
    setDateFilter('ALL');
    setPaymentFilter('ALL');
    setSearchQuery('');
  };

  const hasActiveFilters =
    typeFilter !== 'ALL' || dateFilter !== 'ALL' || paymentFilter !== 'ALL' || searchQuery !== '';

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Title & Add button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-2 border-b border-stone-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t('historyTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t('historySubtitle')}
          </p>
        </div>

        <button
          onClick={onNavigateToAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-900 hover:bg-emerald-950 text-white font-extrabold text-xs sm:text-sm shadow-xs transition shrink-0 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t('addTransactionBtn')}</span>
        </button>
      </div>

      {/* Dynamic Report Summary Box for the filtered period */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/90 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs sm:text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            {dateFilter === 'TODAY'
              ? t('todayIncome')
              : t('filteredSummaryTitle')}
          </h2>

          <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-stone-100 text-slate-700 border border-stone-200">
            {filteredTransactions.length} {t('transactionsCount')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Daily Income Total */}
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-3.5 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider block">
                {t('todayIncome')}
              </span>
              <span className="text-lg sm:text-xl font-black text-emerald-800">
                +{formatCurrency(filteredMetrics.totalIncome)}
              </span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <ArrowDownLeft className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>

          {/* Daily Expense Total */}
          <div className="bg-rose-50/70 border border-rose-200/80 rounded-2xl p-3.5 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-rose-900 uppercase tracking-wider block">
                {t('todayExpenses')}
              </span>
              <span className="text-lg sm:text-xl font-black text-rose-800">
                -{formatCurrency(filteredMetrics.totalExpenses)}
              </span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-900 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>

          {/* Daily Estimated Profit */}
          <div
            className={`border rounded-2xl p-3.5 flex items-center justify-between ${
              isProfitPositive
                ? 'bg-emerald-50/40 border-emerald-300'
                : 'bg-rose-50/40 border-rose-300'
            }`}
          >
            <div>
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                {t('estimatedProfit')}
              </span>
              <span
                className={`text-lg sm:text-xl font-black ${
                  isProfitPositive ? 'text-emerald-800' : 'text-rose-800'
                }`}
              >
                {formatCurrency(filteredMetrics.estimatedProfit)}
              </span>
            </div>
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                isProfitPositive
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-rose-100 text-rose-900'
              }`}
            >
              {isProfitPositive ? (
                <TrendingUp className="w-4 h-4 stroke-[2.5]" />
              ) : (
                <TrendingDown className="w-4 h-4 stroke-[2.5]" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* FILTER CONTROL CARD */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-2xs space-y-4">
        {/* Row 1: Search & Reset */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 rounded-2xl border border-stone-200 text-xs sm:text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-700"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 rounded-xl transition border border-rose-200 shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('resetFiltersBtn')}</span>
            </button>
          )}
        </div>

        {/* Row 2: Date Filters & Type Filters */}
        <div className="space-y-3 pt-3 border-t border-stone-100 text-xs">
          {/* Date Filter Pills */}
          <div>
            <span className="font-extrabold text-slate-600 block mb-1.5 uppercase tracking-wider text-[11px]">
              {t('dateRangeLabel')}
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'ALL', labelKey: 'filterAllTime' },
                { id: 'TODAY', labelKey: 'filterToday' },
                { id: 'YESTERDAY', labelKey: 'filterYesterday' },
                { id: 'LAST7', labelKey: 'filterLast7' },
                { id: 'CUSTOM', labelKey: 'filterCustom' },
              ].map((df) => (
                <button
                  key={df.id}
                  onClick={() => setDateFilter(df.id)}
                  className={`px-3 py-1.5 rounded-xl border font-bold transition cursor-pointer ${
                    dateFilter === df.id
                      ? 'bg-emerald-900 text-white border-emerald-900 shadow-2xs'
                      : 'bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {t(df.labelKey)}
                </button>
              ))}

              {dateFilter === 'CUSTOM' && (
                <input
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="px-2.5 py-1 rounded-xl border border-emerald-400 text-xs text-slate-800 bg-emerald-50/40 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                />
              )}
            </div>
          </div>

          {/* Type Filter & Payment Method Filter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {/* Type */}
            <div>
              <span className="font-extrabold text-slate-600 block mb-1.5 uppercase tracking-wider text-[11px]">
                {t('typeFilterLabel')}
              </span>
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'ALL', labelKey: 'filterAll' },
                  { id: 'INCOME', labelKey: 'filterIncomeOnly' },
                  { id: 'EXPENSE', labelKey: 'filterExpenseOnly' },
                ].map((tf) => (
                  <button
                    key={tf.id}
                    onClick={() => setTypeFilter(tf.id)}
                    className={`flex-1 py-1.5 px-2 rounded-xl border font-bold text-center transition cursor-pointer ${
                      typeFilter === tf.id
                        ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                        : 'bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {t(tf.labelKey)}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <span className="font-extrabold text-slate-600 block mb-1.5 uppercase tracking-wider text-[11px]">
                {t('paymentFilterLabel')}
              </span>
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'ALL', labelKey: 'filterAll' },
                  { id: 'CASH', labelKey: 'filterCashOnly' },
                  { id: 'UPI', labelKey: 'filterUpiOnly' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setPaymentFilter(pm.id)}
                    className={`flex-1 py-1.5 px-2 rounded-xl border font-bold text-center transition cursor-pointer ${
                      paymentFilter === pm.id
                        ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                        : 'bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {t(pm.labelKey)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TRANSACTIONS LIST GROUPED BY DATE */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            {t('transactionsCount')} ({filteredTransactions.length})
          </h2>
          {hasActiveFilters && (
            <span className="text-xs text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-300 font-bold">
              Active Filters
            </span>
          )}
        </div>

        {groupedTransactions.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-stone-200 text-center">
            <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 mx-auto flex items-center justify-center mb-3">
              <Receipt className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-800">{t('noMatchingRecords')}</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              {t('noMatchingSubtitle')}
            </p>
            {hasActiveFilters ? (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold text-xs transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('clearFiltersBtn')}</span>
              </button>
            ) : (
              <button
                onClick={onNavigateToAdd}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-900 text-white font-bold text-xs hover:bg-emerald-950 transition cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{t('addTransactionBtn')}</span>
              </button>
            )}
          </div>
        ) : (
          groupedTransactions.map((group) => (
            <div key={group.date} className="space-y-2.5">
              {/* Date Group Header */}
              <div className="flex items-center justify-between px-1 py-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-stone-100 text-stone-600 flex items-center justify-center">
                    <CalendarDays className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {formatDate(group.date, language)}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    ({group.items.length} {group.items.length === 1 ? t('itemCount') : t('itemsCount')})
                  </span>
                </div>

                {/* Day Subtotals */}
                <div className="flex items-center gap-2 text-[11px] font-bold">
                  <span className="text-emerald-800">+{formatCurrency(group.dayMetrics.totalIncome)}</span>
                  <span className="text-stone-300">/</span>
                  <span className="text-rose-800">-{formatCurrency(group.dayMetrics.totalExpenses)}</span>
                </div>
              </div>

              {/* Transaction Items in this Date Group */}
              <div className="space-y-2">
                {group.items.map((tx) => (
                  <TransactionItem
                    key={tx.id}
                    transaction={tx}
                    onDelete={onDeleteTransaction}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
