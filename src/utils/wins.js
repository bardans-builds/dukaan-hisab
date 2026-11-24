import { getTodayDateString } from './formatters';
import { getTodayClosingRecord } from './closingStorage';

/**
 * Calculates meaningful, grounded small wins based on genuine record-keeping discipline.
 * Zero gimmicks, zero fake points, purely acknowledging useful habits.
 * 
 * @param {Array} transactions
 * @param {string} lang - 'en' | 'hi' | 'od'
 * @returns {Array} List of achieved small wins
 */
export function calculateSmallWins(transactions = [], lang = 'en') {
  const todayStr = getTodayDateString();
  const todayTx = transactions.filter((t) => t.date === todayStr);
  const closingRecord = getTodayClosingRecord();

  const hasIncome = todayTx.some((t) => t.type === 'INCOME');
  const hasExpense = todayTx.some((t) => t.type === 'EXPENSE');
  const hasCash = todayTx.some((t) => t.paymentMethod === 'CASH');
  const hasUPI = todayTx.some((t) => t.paymentMethod === 'UPI');
  const isClosed = Boolean(closingRecord);

  // Calculate unique business days recorded
  const uniqueDates = new Set(transactions.map((t) => t.date));
  const daysCount = uniqueDates.size;

  const wins = [];

  // Win 1: Today's sales recorded
  if (hasIncome) {
    const titles = {
      en: 'Sales Recorded Today',
      hi: 'आज की बिक्री दर्ज की गई',
      od: 'ଆଜିର ବିକ୍ରି ରେକର୍ଡ ହୋଇଛି',
    };
    const descs = {
      en: 'Customer counter inflow is accurately logged.',
      hi: 'ग्राहकों से हुई कमाई का सही हिसाब लिखा गया है।',
      od: 'ଗ୍ରାହକଙ୍କ ଠାରୁ ଆସିଥିବା ଟଙ୍କାର ହିସାବ ଲେଖାଯାଇଛି।',
    };
    wins.push({
      id: 'sales_recorded',
      title: titles[lang] || titles.en,
      desc: descs[lang] || descs.en,
      icon: 'ShoppingBag',
      completed: true,
    });
  }

  // Win 2: Expenses tracked
  if (hasExpense) {
    const titles = {
      en: 'Expenses Accounted For',
      hi: 'दुकान का खर्च दर्ज किया गया',
      od: 'ଦୋକାନ ଖର୍ଚ୍ଚ ରେକର୍ଡ ହୋଇଛି',
    };
    const descs = {
      en: 'Stock, bills and operational spending are accounted for.',
      hi: 'माल खरीद, बिल और अन्य खर्चों का ब्योरा सुरक्षित है।',
      od: 'ଷ୍ଟକ୍ କ୍ରୟ ଓ ଅନ୍ୟାନ୍ୟ ଖର୍ଚ୍ଚର ସଠିକ୍ ହିସାବ ରହିଛି।',
    };
    wins.push({
      id: 'expenses_tracked',
      title: titles[lang] || titles.en,
      desc: descs[lang] || descs.en,
      icon: 'Receipt',
      completed: true,
    });
  }

  // Win 3: Balanced Cash & Digital
  if (hasCash && hasUPI) {
    const titles = {
      en: 'Complete Cash & Digital Ledger',
      hi: 'नकद और यूपीआई दोनों का हिसाब',
      od: 'ନଗଦ ଓ ୟୁପିଆଇ ଉଭୟର ହିସାବ',
    };
    const descs = {
      en: 'Tracking both counter cash and bank QR payments.',
      hi: 'गल्ले के नोटों और ऑनलाइन बैंक दोनों का संतुलन दर्ज है।',
      od: 'କାଉଣ୍ଟର ନଗଦ ଓ ଅନଲାଇନ୍ ବ୍ୟାଙ୍କ ଉଭୟ ସନ୍ତୁଳିତ।',
    };
    wins.push({
      id: 'cash_upi_balanced',
      title: titles[lang] || titles.en,
      desc: descs[lang] || descs.en,
      icon: 'Smartphone',
      completed: true,
    });
  }

  // Win 4: Daily Closing verified
  if (isClosed) {
    const titles = {
      en: 'Day Closed & Verified',
      hi: 'आज का बही-खाता विधिवत बंद',
      od: 'ଆଜିର ଖାତା ସମ୍ପୂର୍ଣ୍ଣ ବନ୍ଦ ଓ ଯାଞ୍ଚ',
    };
    const descs = {
      en: `Ledger verified and closed at ${closingRecord.closedAtTime}.`,
      hi: `गल्ले का मिलान कर ${closingRecord.closedAtTime} पर हिसाब बंद किया गया।`,
      od: `କାଉଣ୍ଟର ଯାଞ୍ଚ କରି ${closingRecord.closedAtTime} ରେ ହିସାବ ବନ୍ଦ ହୋଇଛି।`,
    };
    wins.push({
      id: 'closing_completed',
      title: titles[lang] || titles.en,
      desc: descs[lang] || descs.en,
      icon: 'ShieldCheck',
      completed: true,
    });
  }

  // Win 5: Multi-day history building
  if (daysCount >= 2) {
    const titles = {
      en: `${daysCount} Days of Business History`,
      hi: `${daysCount} दिनों का व्यापारिक इतिहास सुरक्षित`,
      od: `${daysCount} ଦିନର ବ୍ୟବସାୟିକ ଇତିହାସ ସୁରକ୍ଷିତ`,
    };
    const descs = {
      en: 'Consistent daily records make business comparisons reliable.',
      hi: 'नियमित हिसाब रखने से दुकान की प्रगति साफ दिखाई देती है।',
      od: 'ନିୟମିତ ହିସାବ ଲେଖିବା ଦ୍ୱାରା ଦୋକାନର ଉନ୍ନତି ସ୍ପଷ୍ଟ ଜଣାପଡ଼େ।',
    };
    wins.push({
      id: 'history_days',
      title: titles[lang] || titles.en,
      desc: descs[lang] || descs.en,
      icon: 'Calendar',
      completed: true,
    });
  }

  return wins;
}
