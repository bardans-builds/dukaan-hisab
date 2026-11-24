import { getTodayDateString, getCurrentTimeString } from './formatters';

const CLOSING_STORAGE_KEY = 'dukaan_hisab_daily_closings_v2';

export function loadAllDailyClosings() {
  try {
    const raw = localStorage.getItem(CLOSING_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed === 'object' && parsed !== null) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error reading daily closings', e);
  }
  return {};
}

export function getTodayClosingRecord() {
  const closings = loadAllDailyClosings();
  const today = getTodayDateString();
  return closings[today] || null;
}

export function saveTodayClosingRecord(details = {}) {
  const closings = loadAllDailyClosings();
  const today = getTodayDateString();

  const record = {
    date: today,
    closedAtTime: getCurrentTimeString(),
    closedTimestamp: Date.now(),
    verified: true,
    note: details.note || '',
    metricsSnapshot: details.metricsSnapshot || null,
  };

  closings[today] = record;

  try {
    localStorage.setItem(CLOSING_STORAGE_KEY, JSON.stringify(closings));
  } catch (e) {
    console.error('Error saving daily closing', e);
  }

  return record;
}

export function reopenTodayLedger() {
  const closings = loadAllDailyClosings();
  const today = getTodayDateString();

  if (closings[today]) {
    delete closings[today];
    try {
      localStorage.setItem(CLOSING_STORAGE_KEY, JSON.stringify(closings));
    } catch (e) {
      console.error('Error reopening ledger', e);
    }
  }

  return null;
}
