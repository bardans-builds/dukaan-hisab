import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function ResetConfirmModal({ isOpen, onClose, onConfirmReset, onClearAll }) {
  const { t } = useLanguage();
  if (!isOpen) return null;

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

        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 border border-amber-200">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {t('resetModalTitle')}
            </h3>
            <p className="text-xs text-slate-500">
              {t('resetModalSubtitle')}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
          {t('resetModalDesc')}
        </p>

        <div className="space-y-2.5">
          <button
            onClick={() => {
              onConfirmReset();
              onClose();
            }}
            className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm bg-emerald-900 text-white hover:bg-emerald-950 shadow-md shadow-emerald-950/20 transition cursor-pointer"
          >
            {t('resetModalRestoreBtn')}
          </button>

          <button
            onClick={() => {
              onClearAll();
              onClose();
            }}
            className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm bg-stone-100 text-slate-700 hover:bg-rose-50 hover:text-rose-700 border border-stone-200 hover:border-rose-200 transition cursor-pointer"
          >
            {t('resetModalClearAllBtn')}
          </button>

          <button
            onClick={onClose}
            className="w-full py-2 px-4 rounded-xl font-medium text-xs text-slate-400 hover:text-slate-600 transition cursor-pointer"
          >
            {t('resetModalCancelBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
