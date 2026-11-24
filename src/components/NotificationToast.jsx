import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export function NotificationToast({ notification, onClose }) {
  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [notification, onClose]);

  if (!notification) return null;

  const isSuccess = notification.type === 'success';
  const isError = notification.type === 'error';

  return (
    <div className="fixed top-20 right-4 left-4 sm:left-auto sm:w-96 z-50 animate-in slide-in-from-top-4 duration-300">
      <div
        className={`rounded-xl p-4 shadow-lg border flex items-start gap-3 ${
          isSuccess
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
            : isError
            ? 'bg-rose-50 border-rose-200 text-rose-900'
            : 'bg-slate-900 text-white border-slate-800'
        }`}
      >
        <div className="shrink-0 mt-0.5">
          {isSuccess ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          ) : isError ? (
            <AlertCircle className="w-5 h-5 text-rose-600" />
          ) : (
            <Info className="w-5 h-5 text-slate-300" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">{notification.message}</p>
          {notification.subtext && (
            <p className="text-xs opacity-80 mt-0.5">{notification.subtext}</p>
          )}
        </div>

        <button
          onClick={onClose}
          className="shrink-0 text-slate-400 hover:text-slate-600 p-0.5 rounded transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
