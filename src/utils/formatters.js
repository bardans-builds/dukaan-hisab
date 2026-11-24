/**
 * Formats a number into Indian Rupee (INR) currency format: ₹1,23,456 or ₹1,23,456.75
 * Preserves paise (decimals) when present, but displays clean whole numbers without unnecessary .00
 * @param {number} amount
 * @param {boolean|null} showDecimals - null for auto (show if paise exist), or boolean to force
 * @returns {string}
 */
export function formatCurrency(amount, showDecimals = null) {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '₹0';
  }

  const num = Number(amount);
  const isNegative = num < 0;
  const absNum = Math.abs(num);

  // If showDecimals is not explicitly forced, show 2 decimals if amount has paise, else 0
  const hasPaise = showDecimals === null ? (absNum % 1 !== 0) : showDecimals;
  const decimals = hasPaise ? 2 : 0;

  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(absNum);

  return isNegative ? `-${formatted}` : formatted;
}

/**
 * Returns today's date formatted as YYYY-MM-DD in local time
 * @returns {string}
 */
export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns yesterday's date formatted as YYYY-MM-DD
 * @returns {string}
 */
export function getYesterdayDateString() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns date formatted as YYYY-MM-DD for N days ago
 * @param {number} days
 * @returns {string}
 */
export function getDateDaysAgoString(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns date formatted as YYYY-MM-DD for the same date last year
 * @returns {string}
 */
export function getLastYearSameDateString() {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats YYYY-MM-DD to a readable date in specified language
 * @param {string} dateStr
 * @param {string} lang - 'en' | 'hi' | 'od'
 * @param {boolean} includeRelativeLabel
 * @returns {string}
 */
export function formatDate(dateStr, lang = 'en', includeRelativeLabel = true) {
  if (!dateStr) return '';
  
  const todayStr = getTodayDateString();
  const yesterdayStr = getYesterdayDateString();

  if (includeRelativeLabel) {
    if (dateStr === todayStr) {
      if (lang === 'hi') return 'आज';
      if (lang === 'od') return 'ଆଜି';
      return 'Today';
    }
    if (dateStr === yesterdayStr) {
      if (lang === 'hi') return 'कल';
      if (lang === 'od') return 'ଗତକାଲି';
      return 'Yesterday';
    }
  }

  try {
    const [year, month, day] = dateStr.split('-');
    if (!year || !month || !day) return dateStr;
    const dateObj = new Date(Number(year), Number(month) - 1, Number(day));
    
    const localeMap = {
      en: 'en-IN',
      hi: 'hi-IN',
      od: 'or-IN',
    };
    
    return dateObj.toLocaleDateString(localeMap[lang] || 'en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateStr;
  }
}

/**
 * Returns formatted current time (e.g. "10:30 AM")
 * @returns {string}
 */
export function getCurrentTimeString() {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
