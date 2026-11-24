import React, { useState } from 'react';
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  IndianRupee, 
  Check, 
  AlertCircle,
  ArrowLeft,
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
  Banknote,
  Smartphone
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../data/categories';
import { getTodayDateString, getYesterdayDateString, getCurrentTimeString } from '../utils/formatters';

const CATEGORY_ICON_MAP = {
  'Sales': ShoppingBag,
  'Khata Payment': UserCheck,
  'Wholesale': Boxes,
  'Services': Wrench,
  'Other Income': PlusCircle,
  'Stock Purchase': Package,
  'Shop Rent': Home,
  'Electricity & Bills': Zap,
  'Staff Salary': Users,
  'Transport': Truck,
  'Chai & Snacks': Coffee,
  'Packaging': ShoppingBag,
  'Repairs': Wrench,
  'Other Expense': MinusCircle,
};

export function AddTransactionScreen({ onSaveTransaction, onCancel }) {
  const { t, language, getCategory } = useLanguage();
  const todayStr = getTodayDateString();
  const yesterdayStr = getYesterdayDateString();

  const [type, setType] = useState('INCOME'); // 'INCOME' | 'EXPENSE'
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(INCOME_CATEGORIES[0].id);
  const [date, setDate] = useState(todayStr);
  const [paymentMethod, setPaymentMethod] = useState('CASH'); // 'CASH' | 'UPI'
  const [description, setDescription] = useState('');

  // Validation errors
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // Available categories based on active type
  const availableCategories = type === 'INCOME' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  // Handle type change
  const handleTypeChange = (newType) => {
    setType(newType);
    const newCategories = newType === 'INCOME' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setCategory(newCategories[0].id);
    if (errors.type) {
      setErrors((prev) => ({ ...prev, type: null }));
    }
  };

  // Validate form using localized validation strings
  const validateForm = () => {
    const newErrors = {};

    if (!amount || amount.toString().trim() === '') {
      newErrors.amount = t('valAmountRequired');
    } else {
      const numAmount = Number(amount);
      if (isNaN(numAmount)) {
        newErrors.amount = t('valAmountValid');
      } else if (numAmount <= 0) {
        newErrors.amount = t('valAmountGreaterZero');
      }
    }

    if (!category || category.trim() === '') {
      newErrors.category = t('valCategoryRequired');
    }

    if (!date || date.trim() === '') {
      newErrors.date = t('valDateRequired');
    }

    if (!paymentMethod) {
      newErrors.paymentMethod = t('valPaymentRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasSubmitted(true);

    if (!validateForm()) {
      return;
    }

    const newTransaction = {
      id: `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type,
      amount: parseFloat(Number(amount).toFixed(2)),
      category,
      date,
      time: getCurrentTimeString(),
      paymentMethod,
      description: description.trim(),
      createdAt: Date.now(),
    };

    onSaveTransaction(newTransaction);
  };

  const addQuickAmount = (delta) => {
    const current = Number(amount) || 0;
    const updated = current + delta;
    setAmount(updated.toString());
    if (errors.amount) {
      setErrors((prev) => ({ ...prev, amount: null }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-in fade-in duration-200">
      {/* Header with Back button */}
      <div className="flex items-center justify-between pb-2 border-b border-stone-200">
        <button
          onClick={onCancel}
          type="button"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition p-1.5 rounded-xl hover:bg-stone-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('backToDashboard')}</span>
        </button>

        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100/80 text-emerald-950 border border-emerald-300">
          {t('addScreenTag')}
        </span>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-2xs overflow-hidden">
        {/* Form Title Banner */}
        <div className="p-5 sm:p-6 border-b border-stone-100 bg-[#fbf9f4]">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {t('addScreenTitle')}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t('addScreenSubtitle')}
          </p>
        </div>

        {/* Global Error Banner if submission had errors */}
        {hasSubmitted && Object.keys(errors).length > 0 && (
          <div className="m-5 mb-0 p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-rose-900 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <div>
              <p className="font-bold">{t('formErrorsBanner')}</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-rose-800">
                {Object.values(errors).map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          {/* FIELD 1: TRANSACTION TYPE (Income vs Expense) */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              {t('typeLabel')} <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleTypeChange('INCOME')}
                className={`py-3.5 px-4 rounded-2xl border flex items-center justify-center gap-3 font-bold text-sm sm:text-base transition cursor-pointer ${
                  type === 'INCOME'
                    ? 'bg-emerald-800 text-white border-emerald-800 shadow-md ring-2 ring-emerald-200'
                    : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${type === 'INCOME' ? 'bg-white/20' : 'bg-emerald-100 text-emerald-800'}`}>
                  <ArrowDownLeft className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div className="text-left">
                  <div className="leading-tight">{t('incomeType')}</div>
                  <div className={`text-[10px] font-normal ${type === 'INCOME' ? 'text-emerald-100' : 'text-slate-500'}`}>
                    {t('incomeTypeSub')}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleTypeChange('EXPENSE')}
                className={`py-3.5 px-4 rounded-2xl border flex items-center justify-center gap-3 font-bold text-sm sm:text-base transition cursor-pointer ${
                  type === 'EXPENSE'
                    ? 'bg-rose-700 text-white border-rose-700 shadow-md ring-2 ring-rose-200'
                    : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${type === 'EXPENSE' ? 'bg-white/20' : 'bg-rose-100 text-rose-800'}`}>
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div className="text-left">
                  <div className="leading-tight">{t('expenseType')}</div>
                  <div className={`text-[10px] font-normal ${type === 'EXPENSE' ? 'text-rose-100' : 'text-slate-500'}`}>
                    {t('expenseTypeSub')}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* FIELD 2: PROMINENT AMOUNT IN INR */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="tx-amount" className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                {t('amountLabel')} <span className="text-rose-500">*</span>
              </label>
              <span className="text-xs text-slate-500 font-semibold">{t('amountCurrencyHint')}</span>
            </div>

            <div className="relative rounded-2xl shadow-2xs">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                <IndianRupee className="w-6 h-6 stroke-[2.5]" />
              </div>
              <input
                id="tx-amount"
                type="number"
                step="any"
                min="0.01"
                placeholder="0"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (errors.amount) {
                    setErrors((prev) => ({ ...prev, amount: null }));
                  }
                }}
                className={`block w-full pl-12 pr-4 py-3.5 text-2xl font-black rounded-2xl border transition focus:outline-none focus:ring-2 ${
                  errors.amount
                    ? 'border-rose-400 text-rose-900 bg-rose-50/30 focus:ring-rose-200 focus:border-rose-500'
                    : 'border-stone-300 text-slate-900 bg-white focus:ring-emerald-200 focus:border-emerald-700'
                }`}
              />
            </div>

            {/* Inline Error Message */}
            {errors.amount && (
              <p className="mt-1.5 text-xs text-rose-600 font-bold flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.amount}
              </p>
            )}

            {/* Quick Amount Suggestion Chips */}
            <div className="flex items-center gap-2 mt-2.5 flex-wrap">
              <span className="text-[11px] text-slate-500 font-semibold">{t('quickAddLabel')}</span>
              {[100, 500, 1000, 2000, 5000].map((quickVal) => (
                <button
                  key={quickVal}
                  type="button"
                  onClick={() => addQuickAmount(quickVal)}
                  className="px-2.5 py-1 text-xs font-bold bg-stone-100 hover:bg-stone-200 active:bg-stone-300 text-slate-700 rounded-xl border border-stone-200 transition cursor-pointer"
                >
                  +₹{quickVal}
                </button>
              ))}
            </div>
          </div>

          {/* FIELD 3: CATEGORY WITH BEAUTIFUL ICONS */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="tx-category" className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                {t('categoryLabel')} <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] text-slate-500">{t('categoryTapHint')}</span>
            </div>

            {/* Category Chips with Icons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-2.5">
              {availableCategories.map((cat) => {
                const IconComponent = CATEGORY_ICON_MAP[cat.id] || ShoppingBag;
                const isSelected = category === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setCategory(cat.id);
                      if (errors.category) {
                        setErrors((prev) => ({ ...prev, category: null }));
                      }
                    }}
                    className={`p-3 rounded-2xl border flex items-center gap-2.5 text-left transition cursor-pointer ${
                      isSelected
                        ? type === 'INCOME'
                          ? 'bg-emerald-50 text-emerald-950 border-emerald-300 ring-2 ring-emerald-300 shadow-2xs font-extrabold'
                          : 'bg-rose-50 text-rose-950 border-rose-300 ring-2 ring-rose-300 shadow-2xs font-extrabold'
                        : 'bg-stone-50/70 text-slate-700 border-stone-200 hover:bg-stone-100 font-medium'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? type === 'INCOME'
                          ? 'bg-emerald-200 text-emerald-900'
                          : 'bg-rose-200 text-rose-900'
                        : 'bg-white text-slate-500 border border-stone-200'
                    }`}>
                      <IconComponent className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs truncate leading-tight">
                        {getCategory(cat.id)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Accessibility fallback select */}
            <select
              id="tx-category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                if (errors.category) {
                  setErrors((prev) => ({ ...prev, category: null }));
                }
              }}
              className="block w-full px-3.5 py-2 rounded-xl border border-stone-200 text-xs font-semibold bg-stone-50 text-slate-700"
            >
              {availableCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {getCategory(cat.id)}
                </option>
              ))}
            </select>

            {errors.category && (
              <p className="mt-1.5 text-xs text-rose-600 font-bold flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.category}
              </p>
            )}
          </div>

          {/* FIELD 4 & 5: DATE & PAYMENT METHOD IN 2 COLUMNS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Transaction Date */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="tx-date" className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                  {t('dateLabel')} <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setDate(todayStr)}
                    className={`text-[10px] px-2 py-0.5 rounded-full cursor-pointer font-bold ${
                      date === todayStr ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'text-slate-500 hover:underline'
                    }`}
                  >
                    {t('todayChip')}
                  </button>
                  <span className="text-stone-300">|</span>
                  <button
                    type="button"
                    onClick={() => setDate(yesterdayStr)}
                    className={`text-[10px] px-2 py-0.5 rounded-full cursor-pointer font-bold ${
                      date === yesterdayStr ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'text-slate-500 hover:underline'
                    }`}
                  >
                    {t('yesterdayChip')}
                  </button>
                </div>
              </div>

              <input
                id="tx-date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) {
                    setErrors((prev) => ({ ...prev, date: null }));
                  }
                }}
                className={`block w-full px-3.5 py-3 rounded-2xl border text-sm font-semibold transition focus:outline-none focus:ring-2 ${
                  errors.date
                    ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-200'
                    : 'border-stone-300 bg-white focus:ring-emerald-200 focus:border-emerald-700'
                }`}
              />

              {errors.date && (
                <p className="mt-1.5 text-xs text-rose-600 font-bold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.date}
                </p>
              )}
            </div>

            {/* Payment Method (Cash or UPI) */}
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                {t('paymentLabel')} <span className="text-rose-500">*</span>
              </label>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('CASH')}
                  className={`py-3 px-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition cursor-pointer ${
                    paymentMethod === 'CASH'
                      ? 'bg-amber-100 text-amber-950 border-amber-300 shadow-2xs ring-2 ring-amber-200'
                      : 'bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <Banknote className="w-4 h-4 text-amber-700" />
                  <span>{t('cashMethod')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`py-3 px-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition cursor-pointer ${
                    paymentMethod === 'UPI'
                      ? 'bg-blue-100 text-blue-950 border-blue-300 shadow-2xs ring-2 ring-blue-200'
                      : 'bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-blue-700" />
                  <span>{t('upiMethod')}</span>
                </button>
              </div>

              {errors.paymentMethod && (
                <p className="mt-1.5 text-xs text-rose-600 font-bold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.paymentMethod}
                </p>
              )}
            </div>
          </div>

          {/* FIELD 6: OPTIONAL DESCRIPTION WITH CHARACTER COUNTER */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="tx-desc" className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                {t('descriptionLabel')}
              </label>
              <span className="text-[11px] text-slate-400 font-medium">
                {description.length}/120
              </span>
            </div>

            <input
              id="tx-desc"
              type="text"
              maxLength={120}
              placeholder={t('descriptionPlaceholder')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="block w-full px-4 py-3 rounded-2xl border border-stone-300 text-sm text-slate-800 placeholder-slate-400 bg-white transition focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-700"
            />
          </div>

          {/* FORM ACTIONS */}
          <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              className="w-full sm:w-auto sm:flex-1 py-3.5 px-6 rounded-2xl bg-emerald-900 hover:bg-emerald-950 active:scale-[0.99] text-white font-extrabold text-sm shadow-md shadow-emerald-950/20 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>{t('saveTransactionBtn')}</span>
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full sm:w-auto py-3.5 px-5 rounded-2xl bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold text-sm transition cursor-pointer"
            >
              {t('cancelBtn')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
