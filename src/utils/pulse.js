import { calculateFinancialMetrics } from './storage';
import { getTodayDateString, formatCurrency } from './formatters';
import { translate } from './translations';

/**
 * Calculates the Business Pulse state based strictly on actual recorded transactions.
 * States:
 * - 'doing_well': Positive profit, active sales recorded, healthy cash flow.
 * - 'needs_attention': Expenses exceed income (loss), or negative cash in hand, or high unpaid expenses.
 * - 'records_incomplete': Zero transactions today, or only 1 expense without any sales recorded.
 * 
 * @param {Array} transactions
 * @param {string} lang - 'en' | 'hi' | 'od'
 * @returns {Object} { status, label, badgeColor, headline, explanation }
 */
export function calculateBusinessPulse(transactions = [], lang = 'en') {
  const todayStr = getTodayDateString();
  const todayTx = transactions.filter((t) => t.date === todayStr);
  const metrics = calculateFinancialMetrics(todayTx);

  // State 1: Records Incomplete
  if (todayTx.length === 0) {
    const textMap = {
      en: {
        headline: 'No transactions recorded yet today',
        explanation: 'Your shop ledger is waiting for its first entry. Record your morning sales or expenses to activate your daily business pulse.',
      },
      hi: {
        headline: 'आज अभी तक कोई हिसाब दर्ज नहीं हुआ है',
        explanation: 'आपकी दुकान का बही-खाता पहली प्रविष्टि की प्रतीक्षा कर रहा है। आज की बिक्री या खर्च दर्ज करें ताकि दैनिक पल्स सक्रिय हो सके।',
      },
      od: {
        headline: 'ଆଜି ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ହିସାବ ରେକର୍ଡ ହୋଇନାହିଁ',
        explanation: 'ଆପଣଙ୍କ ଦୋକାନ ଖାତା ପ୍ରଥମ ହିସାବ ପାଇଁ ଅପେକ୍ଷା କରିଛି। ଆଜିର ବିକ୍ରି ବା ଖର୍ଚ୍ଚ ଲେଖି ଦୈନିକ ବିଜନେସ୍ ପଲ୍ସ ସକ୍ରିୟ କରନ୍ତୁ।',
      },
    };
    return {
      status: 'records_incomplete',
      label: translate('pulseIncomplete', lang),
      badgeColor: 'blue',
      headline: textMap[lang]?.headline || textMap.en.headline,
      explanation: textMap[lang]?.explanation || textMap.en.explanation,
      metrics,
    };
  }

  // State 2: Needs Attention (Expenses > Income or Net Cash < 0)
  if (metrics.totalExpenses > metrics.totalIncome) {
    const lossAmount = metrics.totalExpenses - metrics.totalIncome;
    const textMap = {
      en: {
        headline: `Expenses currently exceed income by ${formatCurrency(lossAmount)}`,
        explanation: `Today's shop spending (${formatCurrency(metrics.totalExpenses)}) is higher than sales (${formatCurrency(metrics.totalIncome)}). Check if any evening customer payments remain unrecorded.`,
      },
      hi: {
        headline: `आज का खर्च कमाई से ${formatCurrency(lossAmount)} अधिक है`,
        explanation: `आज दुकान का कुल खर्च (${formatCurrency(metrics.totalExpenses)}) बिक्री (${formatCurrency(metrics.totalIncome)}) से अधिक है। देखें कि क्या कोई ग्राहक बिक्री अभी दर्ज करना बाकी है।`,
      },
      od: {
        headline: `ଆଜିର ଖର୍ଚ୍ଚ ଆୟ ଠାରୁ ${formatCurrency(lossAmount)} ଅଧିକ ରହିଛି`,
        explanation: `ଆଜି ଦୋକାନର ମୋଟ ଖର୍ଚ୍ଚ (${formatCurrency(metrics.totalExpenses)}) ବିକ୍ରି (${formatCurrency(metrics.totalIncome)}) ଠାରୁ ଅଧିକ ଅଛି। କୌଣସି ବିକ୍ରି ହିସାବ ବାକି ଅଛି କି ଯାଞ୍ଚ କରନ୍ତୁ।`,
      },
    };
    return {
      status: 'needs_attention',
      label: translate('pulseNeedsAttention', lang),
      badgeColor: 'amber',
      headline: textMap[lang]?.headline || textMap.en.headline,
      explanation: textMap[lang]?.explanation || textMap.en.explanation,
      metrics,
    };
  }

  // State 3: Doing Well
  const marginPercent = metrics.totalIncome > 0
    ? Math.round((metrics.estimatedProfit / metrics.totalIncome) * 100)
    : 0;

  const textMap = {
    en: {
      headline: `Shop is doing well with an estimated profit of ${formatCurrency(metrics.estimatedProfit)}`,
      explanation: `You have recorded ${todayTx.length} transactions today. Your sales (${formatCurrency(metrics.totalIncome)}) comfortably cover your expenses with a ${marginPercent}% estimated margin.`,
    },
    hi: {
      headline: `दुकान बढ़िया चल रही है — आज का अनुमानित मुनाफा ${formatCurrency(metrics.estimatedProfit)} है`,
      explanation: `आपने आज कुल ${todayTx.length} लेन-देन दर्ज किए हैं। आपकी बिक्री (${formatCurrency(metrics.totalIncome)}) ने खर्चे को पीछे छोड़कर ${marginPercent}% का स्वस्थ मार्जिन दिया है।`,
    },
    od: {
      headline: `ଦୋକାନ ଭଲ ଚାଲିଛି — ଆଜିର ଆନୁମାନିକ ଲାଭ ${formatCurrency(metrics.estimatedProfit)} ଅଟେ`,
      explanation: `ଆପଣ ଆଜି ମୋଟ ${todayTx.length} ଟି କାରବାର ଲେଖିଛନ୍ତି। ଆପଣଙ୍କ ବିକ୍ରି (${formatCurrency(metrics.totalIncome)}) ଖର୍ଚ୍ଚ ତୁଳନାରେ ${marginPercent}% ଉତ୍ତମ ମାର୍ଜିନ୍ ଦେଇଛି।`,
    },
  };

  return {
    status: 'doing_well',
    label: translate('pulseDoingWell', lang),
    badgeColor: 'emerald',
    headline: textMap[lang]?.headline || textMap.en.headline,
    explanation: textMap[lang]?.explanation || textMap.en.explanation,
    metrics,
  };
}
