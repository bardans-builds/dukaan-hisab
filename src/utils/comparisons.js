import { calculateFinancialMetrics } from './storage';
import { 
  getTodayDateString, 
  getYesterdayDateString, 
  getDateDaysAgoString, 
  getLastYearSameDateString, 
  formatCurrency, 
  formatDate 
} from './formatters';
import { translate } from './translations';

/**
 * Calculates comparative performance between Today and a past target date.
 * @param {Array} transactions
 * @param {string} targetDate
 * @param {string} labelKey - 'compVsYesterday' | 'compVs5DaysAgo' | 'compVsLastYear'
 * @param {string} lang
 * @returns {Object}
 */
export function getDayComparison(transactions = [], targetDate, labelKey, lang = 'en') {
  const todayStr = getTodayDateString();
  const todayMetrics = calculateFinancialMetrics(transactions, todayStr);
  
  // Filter transactions for target date
  const pastTx = transactions.filter((t) => t.date === targetDate);
  const hasData = pastTx.length > 0;

  if (!hasData) {
    return {
      hasData: false,
      targetDate,
      label: translate(labelKey, lang),
      formattedDate: formatDate(targetDate, lang, false),
    };
  }

  const pastMetrics = calculateFinancialMetrics(transactions, targetDate);

  const calculateDelta = (current, past) => {
    const diff = current - past;
    const isHigher = diff > 0;
    const isLower = diff < 0;
    const isSame = diff === 0;
    const percent = past > 0 ? Math.abs((diff / past) * 100).toFixed(1) : (current > 0 ? '100' : '0');
    return {
      current,
      past,
      diff,
      absDiff: Math.abs(diff),
      percent,
      isHigher,
      isLower,
      isSame,
    };
  };

  const incomeDelta = calculateDelta(todayMetrics.totalIncome, pastMetrics.totalIncome);
  const expenseDelta = calculateDelta(todayMetrics.totalExpenses, pastMetrics.totalExpenses);
  const profitDelta = calculateDelta(todayMetrics.estimatedProfit, pastMetrics.estimatedProfit);

  // Generate clear descriptive sentences in selected language
  const describeDelta = (metricNameKey, deltaObj) => {
    const metricName = translate(metricNameKey, lang);
    const comparisonLabel = translate(labelKey, lang).toLowerCase();
    
    if (deltaObj.isSame) {
      return `${metricName} ${translate('compSame', lang)} (${formatCurrency(deltaObj.current)}).`;
    }
    
    const directionWord = deltaObj.isHigher 
      ? translate('compHigher', lang) 
      : translate('compLower', lang);
      
    const sign = deltaObj.isHigher ? '+' : '-';
    return `${metricName} ${sign}${formatCurrency(deltaObj.absDiff)} (${deltaObj.percent}%) ${directionWord} ${translate('compThan', lang)} ${comparisonLabel}.`;
  };

  return {
    hasData: true,
    targetDate,
    label: translate(labelKey, lang),
    formattedDate: formatDate(targetDate, lang, false),
    todayMetrics,
    pastMetrics,
    income: {
      ...incomeDelta,
      description: describeDelta('todayIncome', incomeDelta),
    },
    expense: {
      ...expenseDelta,
      description: describeDelta('todayExpenses', expenseDelta),
    },
    profit: {
      ...profitDelta,
      description: describeDelta('estimatedProfit', profitDelta),
    },
  };
}

/**
 * Returns comparisons for all three required timeframes:
 * 1. vs Yesterday
 * 2. vs 5 Days Earlier
 * 3. vs Same Date Last Year
 */
export function getAllBusinessComparisons(transactions = [], lang = 'en') {
  const yesterdayStr = getYesterdayDateString();
  const fiveDaysAgoStr = getDateDaysAgoString(5);
  const lastYearStr = getLastYearSameDateString();

  return [
    {
      id: 'yesterday',
      key: 'compVsYesterday',
      data: getDayComparison(transactions, yesterdayStr, 'compVsYesterday', lang),
    },
    {
      id: 'fiveDaysAgo',
      key: 'compVs5DaysAgo',
      data: getDayComparison(transactions, fiveDaysAgoStr, 'compVs5DaysAgo', lang),
    },
    {
      id: 'lastYear',
      key: 'compVsLastYear',
      data: getDayComparison(transactions, lastYearStr, 'compVsLastYear', lang),
    },
  ];
}
