import React from 'react';

export function StatCard({
  title,
  value,
  icon: Icon,
  variant = 'emerald',
  badgeText,
  subtext,
  onClick,
}) {
  const colorStyles = {
    emerald: {
      border: 'border-emerald-200/80',
      bgIcon: 'bg-emerald-50 text-emerald-800 border border-emerald-200/60',
      valueColor: 'text-emerald-850',
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      accentGlow: 'hover:border-emerald-400',
    },
    rose: {
      border: 'border-rose-200/80',
      bgIcon: 'bg-rose-50 text-rose-800 border border-rose-200/60',
      valueColor: 'text-rose-850',
      badgeBg: 'bg-rose-50 text-rose-800 border-rose-300',
      accentGlow: 'hover:border-rose-400',
    },
    indigo: {
      border: 'border-stone-200',
      bgIcon: 'bg-stone-100 text-stone-800 border border-stone-200',
      valueColor: 'text-stone-900',
      badgeBg: 'bg-stone-100 text-stone-800 border-stone-300',
      accentGlow: 'hover:border-stone-400',
    },
    amber: {
      border: 'border-amber-200/80',
      bgIcon: 'bg-amber-50 text-amber-800 border border-amber-200',
      valueColor: 'text-amber-950',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-300',
      accentGlow: 'hover:border-amber-400',
    },
  };

  const style = colorStyles[variant] || colorStyles.emerald;

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-3xl p-4 sm:p-5 border ${style.border} ${style.accentGlow} shadow-2xs transition ${
        onClick ? 'cursor-pointer hover:shadow-xs' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
          {title}
        </span>
        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center shrink-0 ${style.bgIcon}`}>
          <Icon className="w-5 h-5 stroke-[2.2]" />
        </div>
      </div>

      <div className="mt-1">
        <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${style.valueColor}`}>
          {value}
        </div>
      </div>

      {(badgeText || subtext) && (
        <div className="mt-2.5 flex items-center justify-between text-xs pt-2 border-t border-stone-100">
          {subtext && <span className="text-slate-500 text-[11px] truncate">{subtext}</span>}
          {badgeText && (
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ml-auto shrink-0 ${style.badgeBg}`}>
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
