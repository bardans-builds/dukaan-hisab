import { calculateFinancialMetrics } from './storage';
import { getTodayDateString, getYesterdayDateString, formatCurrency } from './formatters';
import { getCategoryLabel } from './translations';

/**
 * Synthesizes today's business activity into a coherent, visual narrative sequence:
 * - Earnings
 * - Expenses
 * - Estimated Profit/Loss
 * - Cash vs UPI split
 * - Trend vs yesterday
 * - What deserves attention
 * 
 * @param {Array} transactions
 * @param {string} lang - 'en' | 'hi' | 'od'
 * @returns {Object}
 */
export function generateTodayDukaanStory(transactions = [], lang = 'en') {
  const todayStr = getTodayDateString();
  const yesterdayStr = getYesterdayDateString();

  const todayTx = transactions.filter((t) => t.date === todayStr);
  const yesterdayTx = transactions.filter((t) => t.date === yesterdayStr);

  const todayMetrics = calculateFinancialMetrics(todayTx);
  const yesterdayMetrics = calculateFinancialMetrics(yesterdayTx);

  if (todayTx.length === 0) {
    const emptyStory = {
      en: {
        headline: 'Today\'s story is waiting to be written.',
        paragraph: 'Every morning brings new customers and opportunities. Record your first sale or opening expense to start today\'s story.',
      },
      hi: {
        headline: 'आज की दुकान की कहानी अभी शुरू होनी है।',
        paragraph: 'हर सुबह नए ग्राहकों और नए अवसरों के साथ आती है। आज की पहली बिक्री या खर्च दर्ज करें और दुकान की कहानी शुरू करें।',
      },
      od: {
        headline: 'ଆଜିର ଦୋକାନ କାହାଣୀ ଆରମ୍ଭ ହେବାକୁ ବାକି ଅଛି।',
        paragraph: 'ପ୍ରତ୍ୟେକ ସକାଳ ନୂଆ ଗ୍ରାହକ ଓ ନୂଆ ସୁଯୋଗ ଆଣିଥାଏ। ପ୍ରଥମ ବିକ୍ରି ବା ଖର୍ଚ୍ଚ ଲେଖି ଆଜିର କାହାଣୀ ଆରମ୍ଭ କରନ୍ତୁ।',
      },
    };
    return {
      hasData: false,
      headline: emptyStory[lang]?.headline || emptyStory.en.headline,
      paragraph: emptyStory[lang]?.paragraph || emptyStory.en.paragraph,
      steps: [],
    };
  }

  // 1. Earnings narrative
  const incomeText = {
    en: `Your counter recorded ${formatCurrency(todayMetrics.totalIncome)} across ${todayTx.filter(t => t.type === 'INCOME').length} sales entries.`,
    hi: `आपकी दुकान ने कुल ${todayTx.filter(t => t.type === 'INCOME').length} बिक्री प्रविष्टियों में ${formatCurrency(todayMetrics.totalIncome)} की कमाई की।`,
    od: `ଆପଣଙ୍କ ଦୋକାନରେ ${todayTx.filter(t => t.type === 'INCOME').length} ଟି ବିକ୍ରି ଏଣ୍ଟ୍ରିରୁ ମୋଟ ${formatCurrency(todayMetrics.totalIncome)} ଆୟ ହୋଇଛି।`,
  };

  // 2. Spending narrative
  const expenseText = {
    en: `You spent ${formatCurrency(todayMetrics.totalExpenses)} on stock and operational needs.`,
    hi: `दुकान के माल, स्टॉक और अन्य जरूरतों पर ${formatCurrency(todayMetrics.totalExpenses)} खर्च हुए।`,
    od: `ଦୋକାନ ସାମଗ୍ରୀ ଓ ଅନ୍ୟାନ୍ୟ ଆବଶ୍ୟକତା ବାବଦରେ ${formatCurrency(todayMetrics.totalExpenses)} ଖର୍ଚ୍ଚ ହୋଇଛି।`,
  };

  // 3. Profit / Loss outcome narrative
  const isProfit = todayMetrics.estimatedProfit >= 0;
  const profitText = {
    en: isProfit
      ? `That brings an estimated daily profit of ${formatCurrency(todayMetrics.estimatedProfit)}.`
      : `Today resulted in a temporary net deficit of ${formatCurrency(Math.abs(todayMetrics.estimatedProfit))}.`,
    hi: isProfit
      ? `इससे आपकी दुकान को आज लगभग ${formatCurrency(todayMetrics.estimatedProfit)} का शुद्ध मुनाफा मिला।`
      : `आज दुकान को लगभग ${formatCurrency(Math.abs(todayMetrics.estimatedProfit))} का अस्थायी घाटा रहा।`,
    od: isProfit
      ? `ଏହା ଦ୍ୱାରା ଆଜି ଦୋକାନକୁ ପ୍ରାୟ ${formatCurrency(todayMetrics.estimatedProfit)} ର ଆନୁମାନିକ ଲାଭ ମିଳିଛି।`
      : `ଆଜି ଦୋକାନରେ ପ୍ରାୟ ${formatCurrency(Math.abs(todayMetrics.estimatedProfit))} ର ଅସ୍ଥାୟୀ କ୍ଷତି ରହିଛି।`,
  };

  // 4. Payment channel narrative
  const paymentText = {
    en: `You hold ${formatCurrency(todayMetrics.totalCash)} in physical counter cash, and ${formatCurrency(todayMetrics.totalUPI)} landed directly in your bank account via UPI.`,
    hi: `गल्ले में ${formatCurrency(todayMetrics.totalCash)} नकद मौजूद है, और ${formatCurrency(todayMetrics.totalUPI)} सीधे बैंक खाते में यूपीआई से जमा हुआ।`,
    od: `କାଉଣ୍ଟରରେ ${formatCurrency(todayMetrics.totalCash)} ନଗଦ ରହିଛି, ଏବଂ ${formatCurrency(todayMetrics.totalUPI)} ସିଧାସଳଖ ବ୍ୟାଙ୍କ ଖାତାରେ ୟୁପିଆଇ ମାଧ୍ୟମରେ ଜମା ହୋଇଛି।`,
  };

  // 5. Trend vs yesterday
  let trendText = '';
  if (yesterdayTx.length > 0) {
    const diff = todayMetrics.totalIncome - yesterdayMetrics.totalIncome;
    if (diff > 0) {
      if (lang === 'hi') trendText = `कल के मुकाबले बिक्री में ${formatCurrency(diff)} की बढ़ोतरी रही।`;
      else if (lang === 'od') trendText = `ଗତକାଲି ତୁଳନାରେ ବିକ୍ରିରେ ${formatCurrency(diff)} ର ବୃଦ୍ଧି ଘଟିଛି।`;
      else trendText = `Sales grew by ${formatCurrency(diff)} compared with yesterday.`;
    } else if (diff < 0) {
      if (lang === 'hi') trendText = `कल के मुकाबले आज बिक्री में ${formatCurrency(Math.abs(diff))} की कमी रही।`;
      else if (lang === 'od') trendText = `ଗତକାଲି ତୁଳନାରେ ଆଜି ବିକ୍ରିରେ ${formatCurrency(Math.abs(diff))} କମ୍ ରହିଛି।`;
      else trendText = `Sales were ${formatCurrency(Math.abs(diff))} lower than yesterday.`;
    } else {
      if (lang === 'hi') trendText = `आज की बिक्री बिल्कुल कल जितनी ही रही।`;
      else if (lang === 'od') trendText = `ଆଜିର ବିକ୍ରି ଗତକାଲି ସହିତ ସମାନ ରହିଛି।`;
      else trendText = `Sales were equal to yesterday.`;
    }
  }

  // 6. Attention point
  let attentionPoint = '';
  if (todayMetrics.totalExpenses > todayMetrics.totalIncome) {
    if (lang === 'hi') attentionPoint = 'आज का खर्च बिक्री से अधिक है — कल की बिक्री से नकद संतुलन बनाएं।';
    else if (lang === 'od') attentionPoint = 'ଆଜିର ଖର୍ଚ୍ଚ ବିକ୍ରି ଠାରୁ ଅଧିକ ଅଛି — ଆଗାମୀ ବିକ୍ରିରୁ ସନ୍ତୁଳନ ରଖନ୍ତୁ।';
    else attentionPoint = 'Expenses currently exceed sales — verify all customer sales are recorded.';
  } else if (todayMetrics.totalCash > 3000) {
    if (lang === 'hi') attentionPoint = `गल्ले में अच्छा नकद (${formatCurrency(todayMetrics.totalCash)}) है — कल का छुट्टा रखकर बाकी सुरक्षित करें।`;
    else if (lang === 'od') attentionPoint = `କାଉଣ୍ଟରରେ ଉତ୍ତମ ନଗଦ (${formatCurrency(todayMetrics.totalCash)}) ଅଛି — କିଛି ବ୍ୟାଙ୍କରେ ଜମା କରିପାରିବେ।`;
    else attentionPoint = `Healthy cash balance (${formatCurrency(todayMetrics.totalCash)}) in counter drawer — keep morning change safe.`;
  } else {
    if (lang === 'hi') attentionPoint = 'दुकान का हिसाब व्यवस्थित है — शाम को बही बंद करना न भूलें।';
    else if (lang === 'od') attentionPoint = 'ଦୋକାନ ହିସାବ ସୁବ୍ୟବସ୍ଥିତ ଅଛି — ସନ୍ଧ୍ୟାରେ ଖାତା ବନ୍ଦ କରିବାକୁ ଭୁଲନ୍ତୁ ନାହିଁ।';
    else attentionPoint = 'Business balance is healthy — remember to perform the Daily Closing review.';
  }

  return {
    hasData: true,
    incomeNarrative: incomeText[lang] || incomeText.en,
    expenseNarrative: expenseText[lang] || expenseText.en,
    profitNarrative: profitText[lang] || profitText.en,
    paymentNarrative: paymentText[lang] || paymentText.en,
    trendNarrative: trendText,
    attentionNarrative: attentionPoint,
    metrics: todayMetrics,
  };
}
