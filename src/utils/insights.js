import { calculateFinancialMetrics } from './storage';
import { getTodayDateString, getYesterdayDateString, formatCurrency } from './formatters';
import { getCategoryLabel } from './translations';

/**
 * Generates rule-based practical business insights from actual transactions.
 * Strictly rule-based, transparent, and designed for small shop owners.
 * 
 * @param {Array} transactions
 * @param {string} lang - 'en' | 'hi' | 'od'
 * @returns {Object}
 */
export function generateBusinessInsights(transactions = [], lang = 'en') {
  const todayStr = getTodayDateString();
  const yesterdayStr = getYesterdayDateString();

  const todayTx = transactions.filter((t) => t.date === todayStr);
  const yesterdayTx = transactions.filter((t) => t.date === yesterdayStr);

  const todayMetrics = calculateFinancialMetrics(todayTx);
  const yesterdayMetrics = calculateFinancialMetrics(yesterdayTx);

  if (todayTx.length === 0) {
    const noDataText = {
      en: 'No transactions recorded today yet. Add income or expenses to see real business insights.',
      hi: 'आज अभी तक कोई हिसाब दर्ज नहीं है। व्यावहारिक समझ देखने हेतु पहले लेन-देन दर्ज करें।',
      od: 'ଆଜି ପର୍ଯ୍ୟନ୍ତ କୌଣସି ହିସାବ ରେକର୍ଡ ହୋଇନାହିଁ। ବ୍ୟବସାୟିକ ତଥ୍ୟ ପାଇଁ ପ୍ରଥମେ କାରବାର ଲେଖନ୍ତୁ।',
    };
    return {
      hasData: false,
      message: noDataText[lang] || noDataText.en,
    };
  }

  // 1. Identify categories with higher expenses
  const expenseByCategory = {};
  todayTx.forEach((tx) => {
    if (tx.type === 'EXPENSE') {
      const amount = Number(tx.amount) || 0;
      expenseByCategory[tx.category] = (expenseByCategory[tx.category] || 0) + amount;
    }
  });

  const sortedExpenses = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1]);
  const topExpense = sortedExpenses[0]; // [category, amount]

  let topExpenseInsight = null;
  if (topExpense && todayMetrics.totalExpenses > 0) {
    const catName = getCategoryLabel(topExpense[0], lang);
    const catAmount = topExpense[1];
    const catPercent = Math.round((catAmount / todayMetrics.totalExpenses) * 100);

    const templates = {
      en: `${catName} is your largest expense today at ${formatCurrency(catAmount)}, making up ${catPercent}% of all shop spending.`,
      hi: `${catName} आज का सबसे बड़ा खर्च है (${formatCurrency(catAmount)}), जो कुल खर्चे का ${catPercent}% है।`,
      od: `${catName} ଆଜିର ସର୍ବାଧିକ ଖର୍ଚ୍ଚ (${formatCurrency(catAmount)}), ଯାହା ମୋଟ ଖର୍ଚ୍ଚର ${catPercent}% ଅଟେ।`,
    };
    topExpenseInsight = {
      category: topExpense[0],
      amount: catAmount,
      percentage: catPercent,
      text: templates[lang] || templates.en,
    };
  }

  // 2. Which payment method contributed more income
  let paymentIncomeInsight = null;
  const cashIn = todayMetrics.cashIncome;
  const upiIn = todayMetrics.upiIncome;
  const totalIn = todayMetrics.totalIncome;

  if (totalIn > 0) {
    const cashPercent = Math.round((cashIn / totalIn) * 100);
    const upiPercent = Math.round((upiIn / totalIn) * 100);
    const isUpiDominant = upiIn >= cashIn;

    const templates = {
      en: isUpiDominant
        ? `UPI / Online was your primary payment method, contributing ${upiPercent}% (${formatCurrency(upiIn)}) of today's income.`
        : `Cash was your primary payment method, contributing ${cashPercent}% (${formatCurrency(cashIn)}) of today's counter income.`,
      hi: isUpiDominant
        ? `यूपीआई / ऑनलाइन आज का मुख्य साधन रहा, जिससे ${upiPercent}% (${formatCurrency(upiIn)}) कमाई बैंक में आई।`
        : `नकद गल्ला आज की कमाई का मुख्य साधन रहा, जिससे ${cashPercent}% (${formatCurrency(cashIn)}) नकद प्राप्त हुआ।`,
      od: isUpiDominant
        ? `ୟୁପିଆଇ / ଅନଲାଇନ୍ ଆଜିର ମୁଖ୍ୟ ମାଧ୍ୟମ ରହିଛି, ଯାହା ଆୟର ${upiPercent}% (${formatCurrency(upiIn)}) ବ୍ୟାଙ୍କକୁ ଆଣିଛି।`
        : `ନଗଦ କାଉଣ୍ଟର ଆଜିର ମୁଖ୍ୟ ମାଧ୍ୟମ ରହିଛି, ଯାହା ମୋଟ ଆୟର ${cashPercent}% (${formatCurrency(cashIn)}) ଅଟେ।`,
    };

    paymentIncomeInsight = {
      isUpiDominant,
      cashPercent,
      upiPercent,
      text: templates[lang] || templates.en,
    };
  }

  // 3. Explain changes in income and expenses compared to yesterday
  let trendExplanation = null;
  if (yesterdayTx.length > 0) {
    const incomeDiff = todayMetrics.totalIncome - yesterdayMetrics.totalIncome;
    const expenseDiff = todayMetrics.totalExpenses - yesterdayMetrics.totalExpenses;

    let explanationText = '';
    if (incomeDiff > 0) {
      if (lang === 'hi') {
        explanationText = `कल के मुकाबले आज की बिक्री ${formatCurrency(Math.abs(incomeDiff))} अधिक रही।`;
      } else if (lang === 'od') {
        explanationText = `ଗତକାଲି ତୁଳନାରେ ଆଜିର ବିକ୍ରି ${formatCurrency(Math.abs(incomeDiff))} ଅଧିକ ରହିଛି।`;
      } else {
        explanationText = `Sales are up by ${formatCurrency(Math.abs(incomeDiff))} compared to yesterday.`;
      }
    } else if (incomeDiff < 0) {
      if (lang === 'hi') {
        explanationText = `कल के मुकाबले आज की बिक्री ${formatCurrency(Math.abs(incomeDiff))} कम रही।`;
      } else if (lang === 'od') {
        explanationText = `ଗତକାଲି ତୁଳନାରେ ଆଜିର ବିକ୍ରି ${formatCurrency(Math.abs(incomeDiff))} କମ୍ ରହିଛି।`;
      } else {
        explanationText = `Sales are lower by ${formatCurrency(Math.abs(incomeDiff))} compared to yesterday.`;
      }
    } else {
      if (lang === 'hi') {
        explanationText = `आज की बिक्री बिल्कुल कल जितनी ही रही (${formatCurrency(todayMetrics.totalIncome)})।`;
      } else if (lang === 'od') {
        explanationText = `ଆଜିର ବିକ୍ରି ଗତକାଲି ସହିତ ସମାନ ରହିଛି (${formatCurrency(todayMetrics.totalIncome)})।`;
      } else {
        explanationText = `Sales were equal to yesterday at ${formatCurrency(todayMetrics.totalIncome)}.`;
      }
    }

    trendExplanation = {
      incomeDiff,
      expenseDiff,
      text: explanationText,
    };
  }

  // 4. Practical Shopkeeper Suggestion (Rule-based heuristics)
  let actionableTip = '';
  const netCash = todayMetrics.totalCash;

  if (todayMetrics.totalExpenses > todayMetrics.totalIncome) {
    if (lang === 'hi') {
      actionableTip = 'आज का खर्च बिक्री से अधिक है। आगामी स्टॉक खरीद और नकद भुगतान की योजना बनाकर नकदी प्रवाह संतुलित रखें।';
    } else if (lang === 'od') {
      actionableTip = 'ଆଜିର ଖର୍ଚ୍ଚ ବିକ୍ରି ଠାରୁ ଅଧିକ ଅଛି। ଆଗାମୀ ଷ୍ଟକ୍ କ୍ରୟ ଓ ପୈଠ ଯୋଜନା କରି ନଗଦ ସନ୍ତୁଳନ ରଖନ୍ତୁ।';
    } else {
      actionableTip = 'Today\'s expenses exceed income. Review upcoming stock purchases to maintain positive operational cash flow.';
    }
  } else if (netCash > 3000) {
    if (lang === 'hi') {
      actionableTip = `गल्ले में ₹${formatCurrency(netCash)} नकद है। कल सुबह के लिए आवश्यक छुट्टा रखकर अतिरिक्त नकद बैंक में सुरक्षित जमा करने पर विचार करें।`;
    } else if (lang === 'od') {
      actionableTip = `କାଉଣ୍ଟରରେ ₹${formatCurrency(netCash)} ନଗଦ ଅଛି। ସକାଳ ପାଇଁ ଆବଶ୍ୟକ ଖୁଚୁରା ରଖି ବାକି ଟଙ୍କା ବ୍ୟାଙ୍କରେ ସୁରକ୍ଷିତ ଜମା କରିପାରିବେ।`;
    } else {
      actionableTip = `Your counter has ${formatCurrency(netCash)} in cash. Retain necessary morning change and consider depositing the surplus in your bank account.`;
    }
  } else if (upiIn > cashIn * 1.5) {
    if (lang === 'hi') {
      actionableTip = 'ग्राहकों द्वारा ऑनलाइन यूपीआई का अच्छा उपयोग हो रहा है। गल्ले में चोरी या नोटों के नुकसान का जोखिम न्यूनतम है।';
    } else if (lang === 'od') {
      actionableTip = 'ଗ୍ରାହକମାନେ ୟୁପିଆଇ ଭଲ ବ୍ୟବହାର କରୁଛନ୍ତି। କାଉଣ୍ଟରରେ ନଗଦ ହରାଇବା ବା ଚୋରି ହେବାର ଆଶଙ୍କା କମ୍ ରହିଛି।';
    } else {
      actionableTip = 'Strong digital QR collections today. Counter cash handling is minimized, reducing theft and accounting shrinkage.';
    }
  } else {
    if (lang === 'hi') {
      actionableTip = 'नकद और यूपीआई दोनों का अच्छा संतुलन है। दिन समाप्त करने से पहले "दैनिक क्लोजिंग" द्वारा गल्ले का मिलान अवश्य करें।';
    } else if (lang === 'od') {
      actionableTip = 'ନଗଦ ଓ ୟୁପିଆଇ ମଧ୍ୟରେ ଉତ୍ତମ ସନ୍ତୁଳନ ରହିଛି। ଦିନ ଶେଷରେ "ଦୈନିକ କ୍ଲୋଜିଂ" କରି ଟଙ୍କା ମିଳାଇ ନିଅନ୍ତୁ।';
    } else {
      actionableTip = 'Healthy balance between cash and UPI inflow. Complete the Daily Closing before leaving to verify physical cash drawer.';
    }
  }

  return {
    hasData: true,
    topExpense: topExpenseInsight,
    paymentMethod: paymentIncomeInsight,
    trend: trendExplanation,
    tip: actionableTip,
  };
}
