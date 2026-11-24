import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { DashboardScreen } from './screens/DashboardScreen';
import { AddTransactionScreen } from './screens/AddTransactionScreen';
import { ReportsScreen } from './screens/ReportsScreen';
import { ResetConfirmModal } from './components/ResetConfirmModal';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { DailyClosingModal } from './components/DailyClosingModal';
import { NotificationToast } from './components/NotificationToast';
import { 
  loadTransactions, 
  saveTransactions, 
  resetDemoTransactions, 
  clearAllTransactions 
} from './utils/storage';
import { 
  getTodayClosingRecord, 
  saveTodayClosingRecord, 
  reopenTodayLedger 
} from './utils/closingStorage';
import { formatCurrency } from './utils/formatters';

function MainApp() {
  const { t, getCategory } = useLanguage();

  const [transactions, setTransactions] = useState([]);
  const [activeScreen, setActiveScreen] = useState('dashboard'); // 'dashboard' | 'add' | 'history'
  const [notification, setNotification] = useState(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isClosingModalOpen, setIsClosingModalOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState(null);
  const [closingRecord, setClosingRecord] = useState(null);

  // Initialize data on mount
  useEffect(() => {
    const data = loadTransactions();
    setTransactions(data);

    const closing = getTodayClosingRecord();
    setClosingRecord(closing);
  }, []);

  // Save new transaction
  const handleSaveTransaction = (newTx) => {
    const updated = [newTx, ...transactions];
    setTransactions(updated);
    saveTransactions(updated);

    // Show success notification
    setNotification({
      type: 'success',
      message: t('toastTxSaved'),
      subtext: `${newTx.type === 'INCOME' ? t('ratioIncome') : t('ratioExpense')}: ${formatCurrency(newTx.amount)} (${getCategory(newTx.category)}).`,
    });

    // Return to dashboard smoothly
    setActiveScreen('dashboard');
  };

  // Trigger delete modal
  const handleRequestDelete = (tx) => {
    setTransactionToDelete(tx);
  };

  // Execute deletion after user confirms in modal
  const handleConfirmDelete = () => {
    if (!transactionToDelete) return;

    const target = transactionToDelete;
    const updated = transactions.filter((t) => t.id !== target.id);
    setTransactions(updated);
    saveTransactions(updated);

    setNotification({
      type: 'info',
      message: t('toastTxDeleted'),
      subtext: `${getCategory(target.category)} (${formatCurrency(target.amount)})`,
    });

    setTransactionToDelete(null);
  };

  // Daily Closing actions
  const handleCompleteClosing = (details) => {
    const record = saveTodayClosingRecord(details);
    setClosingRecord(record);
    setIsClosingModalOpen(false);

    setNotification({
      type: 'success',
      message: t('toastDayClosed'),
      subtext: `${t('closingTimestampPrefix')} ${record.closedAtTime}`,
    });
  };

  const handleReopenLedger = () => {
    reopenTodayLedger();
    setClosingRecord(null);
    setIsClosingModalOpen(false);

    setNotification({
      type: 'info',
      message: t('toastDayReopened'),
      subtext: t('closingStatusOpen'),
    });
  };

  // Reset to initial demo transactions
  const handleConfirmReset = () => {
    const fresh = resetDemoTransactions();
    setTransactions(fresh);
    setNotification({
      type: 'success',
      message: t('toastDemoRestored'),
      subtext: 'Demo transactions restored.',
    });
  };

  // Clear all records
  const handleClearAll = () => {
    const empty = clearAllTransactions();
    setTransactions(empty);
    setNotification({
      type: 'info',
      message: t('toastAllCleared'),
      subtext: '0 records remaining.',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f4] text-slate-800 selection:bg-emerald-800 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        onOpenResetModal={() => setIsResetModalOpen(true)}
        onOpenClosingModal={() => setIsClosingModalOpen(true)}
        isDayClosed={Boolean(closingRecord)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-3.5 sm:px-6 py-6 pb-28 lg:pb-12">
        {activeScreen === 'dashboard' && (
          <DashboardScreen
            transactions={transactions}
            onNavigateToAdd={() => setActiveScreen('add')}
            onNavigateToHistory={() => setActiveScreen('history')}
            onDeleteTransaction={handleRequestDelete}
            onOpenClosingModal={() => setIsClosingModalOpen(true)}
            closingRecord={closingRecord}
          />
        )}

        {activeScreen === 'add' && (
          <AddTransactionScreen
            onSaveTransaction={handleSaveTransaction}
            onCancel={() => setActiveScreen('dashboard')}
          />
        )}

        {activeScreen === 'history' && (
          <ReportsScreen
            transactions={transactions}
            onNavigateToAdd={() => setActiveScreen('add')}
            onDeleteTransaction={handleRequestDelete}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        onOpenClosingModal={() => setIsClosingModalOpen(true)}
        isDayClosed={Boolean(closingRecord)}
      />

      {/* One-Minute Daily Closing Modal */}
      <DailyClosingModal
        isOpen={isClosingModalOpen}
        onClose={() => setIsClosingModalOpen(false)}
        transactions={transactions}
        closingRecord={closingRecord}
        onCompleteClosing={handleCompleteClosing}
        onReopenLedger={handleReopenLedger}
      />

      {/* Confirmation Dialog Before Deleting Any Transaction */}
      <DeleteConfirmModal
        transaction={transactionToDelete}
        onClose={() => setTransactionToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* Confirmation Modal for Resetting Demonstration Data */}
      <ResetConfirmModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirmReset={handleConfirmReset}
        onClearAll={handleClearAll}
      />

      {/* Floating Notification Toast */}
      <NotificationToast
        notification={notification}
        onClose={() => setNotification(null)}
      />

      {/* Professional Indian Retail Footer */}
      <footer className="hidden lg:block py-6 border-t border-[#e8e2d5] text-center text-xs text-slate-500 bg-[#fbf9f4]">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
          <p>© {new Date().getFullYear()} {t('brandName')} • {t('footerCopy')}</p>
          <p className="text-slate-400">{t('footerOffline')}</p>
        </div>
      </footer>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}

export default App;
