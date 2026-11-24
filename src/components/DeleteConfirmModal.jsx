import React from 'react';
import { ArrowDownLeft, ArrowUpRight, Banknote, Smartphone, X, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, formatDate } from '../utils/formatters';

export function DeleteConfirmModal({ transaction, onClose, onConfirm }) {
  const { t, language, getCategory } = useLanguage();
  if (!transaction) return null;

  const isIncome = transaction.type === 'INCOME';
  const isUPI = transaction.paymentMethod === 'UPI';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-stone-200 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-100">
            <Trash2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {t('deleteModalTitle')}
            </h3>
            <p className="text-xs text-slate-500">
              {t('deleteModalSubtitle')}
            </p>
          </div>
        </div>

        {/* Transaction Summary Card */}
        <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200 mb-4 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold border ${
                isIncome 
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                  : 'bg-rose-50 text-rose-800 border-rose-200'
              }`}>
                {isIncome ? <ArrowDownLeft className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                {isIncome ? t('ratioIncome') : t('ratioExpense')}
              </span>

              <span className="text-xs font-bold text-slate-800">
                {getCategory(transaction.category)}
              </span>
            </div>

            <span className={`text-base font-black ${isIncome ? 'text-emerald-800' : 'text-rose-800'}`}>
              {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
            </span>
          </div>

          {transaction.description && (
            <p className="text-xs text-slate-600 italic">
              "{transaction.description}"
            </p>
          )}

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-stone-200">
            <span>{formatDate(transaction.date, language)} {transaction.time ? `• ${transaction.time}` : ''}</span>
            <span className="flex items-center gap-1 font-bold">
              {isUPI ? <Smartphone className="w-3 h-3 text-blue-600" /> : <Banknote className="w-3 h-3 text-amber-600" />}
              {isUPI ? t('upiMethod') : t('cashMethod')}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-600 mb-5 leading-relaxed">
          {t('deleteModalWarning')}
        </p>

        {/* Modal Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-xl border border-stone-200 hover:bg-stone-100 text-slate-700 font-bold text-xs sm:text-sm transition cursor-pointer"
          >
            {t('deleteModalCancelBtn')}
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white font-bold text-xs sm:text-sm shadow-md shadow-rose-600/20 transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>{t('deleteModalConfirmBtn')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
