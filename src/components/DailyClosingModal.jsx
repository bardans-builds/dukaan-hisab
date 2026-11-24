import React, { useState } from 'react';
import { 
  CheckCircle2, 
  X, 
  Banknote, 
  Smartphone, 
  Lock, 
  Unlock, 
  ShieldCheck, 
  Receipt,
  FileCheck2,
  AlertCircle,
  Store,
  Sparkles,
  Check
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, formatDate, getTodayDateString } from '../utils/formatters';
import { calculateFinancialMetrics } from '../utils/storage';

export function DailyClosingModal({ 
  isOpen, 
  onClose, 
  transactions, 
  closingRecord, 
  onCompleteClosing, 
  onReopenLedger 
}) {
  const { t, language } = useLanguage();
  const todayStr = getTodayDateString();
  const todayMetrics = calculateFinancialMetrics(transactions, todayStr);

  const [closingNote, setClosingNote] = useState('');
  const [cashChecked, setCashChecked] = useState(true);
  const [recordsChecked, setRecordsChecked] = useState(true);

  if (!isOpen) return null;

  const isClosed = Boolean(closingRecord);

  const handleConfirmClose = () => {
    onCompleteClosing({
      note: closingNote,
      metricsSnapshot: todayMetrics,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-5 sm:p-7 shadow-2xl border border-stone-200 relative animate-in zoom-in-95 duration-200 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-stone-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Shutter / Evening Closing Header Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 rounded-2xl p-4 text-white mb-5 relative overflow-hidden shadow-md">
          <div className="flex items-center gap-3 relative z-10">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
              isClosed 
                ? 'bg-emerald-500 text-emerald-950 border-emerald-300' 
                : 'bg-emerald-800 text-emerald-100 border-emerald-700'
            }`}>
              {isClosed ? <ShieldCheck className="w-6 h-6 stroke-[2.5]" /> : <Store className="w-6 h-6 stroke-[2]" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black tracking-tight text-white">
                  {t('closingTitle')}
                </h3>
              </div>
              <p className="text-[11px] sm:text-xs text-emerald-200/90 mt-0.5">
                {t('closingSubtitle')}
              </p>
            </div>
          </div>
        </div>

        {/* Verified Official Shutter Stamp if already closed */}
        {isClosed && (
          <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/60 border-2 border-emerald-400 rounded-2xl p-4 mb-5 relative overflow-hidden">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 stroke-[3]" />
              </div>
              <div className="text-xs flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-black text-emerald-950 text-sm">
                    {t('closingStatusClosed')}
                  </p>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900 border border-emerald-300">
                    VERIFIED
                  </span>
                </div>
                <p className="text-emerald-800 font-semibold mt-0.5">
                  {t('closingTimestampPrefix')} {closingRecord.closedAtTime} • {formatDate(todayStr, language, false)}
                </p>
                {closingRecord.note && (
                  <p className="text-slate-700 italic mt-2 pt-2 border-t border-emerald-300/60 text-[11px]">
                    "{closingRecord.note}"
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Day-End Financial Summary */}
        <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 mb-5 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-stone-200">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
              {t('closingSummaryHeading')}
            </span>
            <span className="text-xs font-bold text-emerald-900">
              {formatDate(todayStr, language, true)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center py-1">
            <div className="p-2.5 rounded-xl bg-white border border-stone-200 shadow-2xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block truncate">
                {t('todayIncome')}
              </span>
              <span className="text-sm sm:text-base font-black text-emerald-850">
                +{formatCurrency(todayMetrics.totalIncome)}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-stone-200 shadow-2xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block truncate">
                {t('todayExpenses')}
              </span>
              <span className="text-sm sm:text-base font-black text-rose-850">
                -{formatCurrency(todayMetrics.totalExpenses)}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-stone-200 shadow-2xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block truncate">
                {t('estimatedProfit')}
              </span>
              <span className={`text-sm sm:text-base font-black ${
                todayMetrics.estimatedProfit >= 0 ? 'text-emerald-900' : 'text-rose-900'
              }`}>
                {formatCurrency(todayMetrics.estimatedProfit)}
              </span>
            </div>
          </div>

          {/* Physical Cash Drawer Tally */}
          <div className="bg-amber-50/80 border border-amber-200/90 rounded-xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 border border-amber-300">
                <Banknote className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-amber-950 block">{t('closingCashTally')}</span>
                <span className="text-[10px] text-amber-800 block">
                  {t('inflow')}: {formatCurrency(todayMetrics.cashIncome)} • {t('outflow')}: {formatCurrency(todayMetrics.cashExpense)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block">{t('netCash')}</span>
              <span className="text-base sm:text-lg font-black text-amber-950">
                {formatCurrency(todayMetrics.totalCash)}
              </span>
            </div>
          </div>

          {/* UPI Bank Balance Addition */}
          <div className="bg-blue-50/80 border border-blue-200/90 rounded-xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 border border-blue-300">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-blue-950 block">{t('closingUPITally')}</span>
                <span className="text-[10px] text-blue-800 block">
                  {t('inflow')}: {formatCurrency(todayMetrics.upiIncome)} • {t('outflow')}: {formatCurrency(todayMetrics.upiExpense)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block">{t('netUPI')}</span>
              <span className="text-base sm:text-lg font-black text-blue-950">
                {formatCurrency(todayMetrics.totalUPI)}
              </span>
            </div>
          </div>
        </div>

        {/* Verification Checklist */}
        {!isClosed && (
          <div className="space-y-3 mb-5">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider block">
              {t('closingChecklistHeading')}
            </span>

            <label className="flex items-start gap-3 p-3 rounded-2xl border border-stone-200 hover:bg-stone-50 transition cursor-pointer select-none">
              <input
                type="checkbox"
                checked={cashChecked}
                onChange={(e) => setCashChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-emerald-800 focus:ring-emerald-700"
              />
              <span className="text-xs text-slate-800 leading-snug font-medium">
                {t('closingCheck1')} ({formatCurrency(todayMetrics.totalCash)})
              </span>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-2xl border border-stone-200 hover:bg-stone-50 transition cursor-pointer select-none">
              <input
                type="checkbox"
                checked={recordsChecked}
                onChange={(e) => setRecordsChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-emerald-800 focus:ring-emerald-700"
              />
              <span className="text-xs text-slate-800 leading-snug font-medium">
                {t('closingCheck2')} ({todayMetrics.transactionCount} {t('transactionsCount')})
              </span>
            </label>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('closingNoteLabel')}
              </label>
              <input
                type="text"
                placeholder={t('closingNotePlaceholder')}
                value={closingNote}
                onChange={(e) => setClosingNote(e.target.value)}
                className="w-full text-xs px-4 py-3 rounded-2xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-700 bg-white"
              />
            </div>
          </div>
        )}

        {/* Modal Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
          {!isClosed ? (
            <>
              <button
                onClick={handleConfirmClose}
                disabled={!cashChecked || !recordsChecked}
                className={`w-full sm:flex-1 py-3.5 px-4 rounded-2xl font-black text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer ${
                  cashChecked && recordsChecked
                    ? 'bg-emerald-900 hover:bg-emerald-950 active:scale-[0.99] text-white shadow-emerald-950/20'
                    : 'bg-stone-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                <span>{t('closingMarkDoneBtn')}</span>
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto py-3.5 px-5 rounded-2xl border border-stone-200 text-slate-700 hover:bg-stone-100 font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                {t('cancelBtn')}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onReopenLedger}
                className="w-full sm:flex-1 py-3 px-4 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
                <span>{t('closingReopenBtn')}</span>
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto py-3 px-6 rounded-2xl bg-slate-900 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                Done
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
