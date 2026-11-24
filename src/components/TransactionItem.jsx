import React from 'react';
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  Banknote, 
  Smartphone, 
  Trash2,
  ShoppingBag,
  UserCheck,
  Boxes,
  Wrench,
  PlusCircle,
  Package,
  Home,
  Zap,
  Users,
  Truck,
  Coffee,
  MinusCircle,
  Receipt
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency, formatDate } from '../utils/formatters';

export function getCategoryIcon(category) {
  switch (category) {
    case 'Sales':
      return ShoppingBag;
    case 'Khata Payment':
      return UserCheck;
    case 'Wholesale':
      return Boxes;
    case 'Services':
      return Wrench;
    case 'Other Income':
      return PlusCircle;
    case 'Stock Purchase':
      return Package;
    case 'Shop Rent':
      return Home;
    case 'Electricity & Bills':
      return Zap;
    case 'Staff Salary':
      return Users;
    case 'Transport':
      return Truck;
    case 'Chai & Snacks':
      return Coffee;
    case 'Packaging':
      return ShoppingBag;
    case 'Repairs':
      return Wrench;
    case 'Other Expense':
      return MinusCircle;
    default:
      return Receipt;
  }
}

export function TransactionItem({ transaction, onDelete }) {
  const { t, language, getCategory } = useLanguage();
  const isIncome = transaction.type === 'INCOME';
  const isUPI = transaction.paymentMethod === 'UPI';
  const CategoryIcon = getCategoryIcon(transaction.category);

  return (
    <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-stone-200/90 hover:border-emerald-300 transition-all hover:shadow-2xs flex items-center justify-between gap-3 group">
      {/* Left: Category Icon & Details */}
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 border ${
            isIncome
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200/80'
              : 'bg-rose-50 text-rose-800 border-rose-200/80'
          }`}
        >
          <CategoryIcon className="w-5 h-5 stroke-[2.2]" />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-slate-800 text-sm sm:text-base truncate">
              {getCategory(transaction.category)}
            </span>

            {/* Payment Mode Badge */}
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                isUPI
                  ? 'bg-blue-50 text-blue-800 border-blue-200'
                  : 'bg-amber-50 text-amber-900 border-amber-200'
              }`}
            >
              {isUPI ? <Smartphone className="w-3 h-3 text-blue-600" /> : <Banknote className="w-3 h-3 text-amber-600" />}
              {isUPI ? t('upiMethod') : t('cashMethod')}
            </span>
          </div>

          {/* Description */}
          {transaction.description && (
            <p className="text-xs text-slate-600 truncate mt-0.5 max-w-xs sm:max-w-md">
              {transaction.description}
            </p>
          )}

          {/* Date & Time */}
          <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
            <span>{formatDate(transaction.date, language)}</span>
            {transaction.time && (
              <>
                <span>•</span>
                <span>{transaction.time}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right: Formatted Amount & Delete Trigger */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 text-right">
        <div>
          <div
            className={`text-base sm:text-lg font-black tracking-tight ${
              isIncome ? 'text-emerald-850' : 'text-rose-850'
            }`}
          >
            {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
          </div>
          <span
            className={`text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-full inline-block border ml-auto ${
              isIncome 
                ? 'text-emerald-800 bg-emerald-50 border-emerald-300' 
                : 'text-rose-800 bg-rose-50 border-rose-300'
            }`}
          >
            {isIncome ? t('ratioIncome') : t('ratioExpense')}
          </span>
        </div>

        {onDelete && (
          <button
            onClick={() => onDelete(transaction)}
            title={t('deleteModalTitle')}
            className="opacity-40 group-hover:opacity-100 hover:text-rose-600 p-2 rounded-xl hover:bg-rose-50 active:bg-rose-100 transition text-slate-400 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
