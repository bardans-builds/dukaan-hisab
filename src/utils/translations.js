/**
 * Dukaan Hisab Multi-Language Translation System
 * Supports: English (en), Hindi (hi), and Odia (od)
 */

export const TRANSLATIONS = {
  en: {
    // Brand
    brandName: 'Dukaan Hisab',
    brandTagline: 'Daily Business Companion',
    demoBadge: 'Shop Companion',
    
    // Navigation
    navDashboard: 'My Dukaan',
    navAdd: 'New Entry',
    navHistory: 'History & Reports',
    navClosing: 'Daily Closing',
    navResetDemo: 'Reset Demo',
    
    // Business Pulse
    pulseTitle: 'Business Pulse',
    pulseDoingWell: 'Doing Well',
    pulseNeedsAttention: 'Needs Attention',
    pulseIncomplete: 'Records Incomplete',

    // Today's Dukaan Story
    storyTitle: "Today's Dukaan Story",
    storySubtitle: 'Your shop’s daily journey told simply through your actual records',
    storyEarned: 'Earnings',
    storySpent: 'Spending',
    storyResult: 'Outcome',
    storyChannels: 'Payment Channels',
    storyTrend: 'Day Trend',
    storyAttention: 'Attention',
    
    // Small Wins
    winsTitle: 'Daily Record-Keeping Milestones',
    winsSubtitle: 'Honoring steady, disciplined bookkeeping habits from your real records',

    // Dashboard
    dashHeroTitle: "Today's Business Journey",
    dashHeroSubtitle: 'Your personal daily companion for small business accounting',
    liveHisabBadge: 'Live Ledger',
    addTransactionBtn: '+ Add Transaction',
    
    todayIncome: "Today's Income",
    todayExpenses: "Today's Expenses",
    estimatedProfit: 'Estimated Profit',
    netLoss: 'Net Loss',
    totalTransactions: 'Total Transactions',
    recordedToday: 'Recorded today',
    allTime: 'All Time',
    clickForHistory: 'Click to view history',
    
    profitFormulaNote: '*Estimated daily profit (Income − Expenses). Not guaranteed accounting audit.',
    profitBadge: 'Profitable',
    lossBadge: 'Net Loss',
    profitMargin: 'margin',
    
    // Ratio & Breakdown
    ratioTitle: "Today's Income vs Expense Balance",
    ratioSubtitle: 'Income and spending balance for today',
    netProfitLabel: 'Net Profit',
    netDeficitLabel: 'Net Deficit',
    ratioIncome: 'Income',
    ratioExpense: 'Expenses',
    noTransactionsToday: 'No transactions recorded today yet.',
    
    paymentMethodsTitle: "Today's Payment Methods",
    paymentMethodsSubtitle: 'Cash and online bank summary',
    cashInCounter: 'Cash in Counter Drawer',
    upiInBank: 'UPI in Bank Account',
    inflow: 'In',
    outflow: 'Out',
    netCash: 'Net Cash in Counter',
    netUPI: 'Net UPI in Bank',
    
    recentTransactions: 'Recent Transactions',
    recentTransactionsSubtitle: 'Latest recorded entries',
    viewAll: 'View All',
    noRecentTransactions: 'No transactions recorded yet',
    noRecentSubtitle: 'Click the button below to record your first income or expense.',
    addFirstTransaction: 'Add First Transaction',
    
    // Business Comparisons
    comparisonsTitle: 'Business Performance Comparisons',
    comparisonsSubtitle: 'Compare today with previous business days',
    compVsYesterday: 'vs Yesterday',
    compVs5DaysAgo: 'vs 5 Days Earlier',
    compVsLastYear: 'vs Same Date Last Year',
    compNoData: 'No transaction data exists for this comparison date.',
    compHigher: 'higher',
    compLower: 'lower',
    compSame: 'no change',
    compIncomeChange: 'Income is',
    compExpenseChange: 'Expenses are',
    compProfitChange: 'Estimated profit is',
    compThan: 'than',
    
    // Business Insights
    insightsTitle: 'Business Insights & Suggestions',
    insightsSubtitle: 'Practical observations calculated from your actual transactions',
    insightTopExpense: 'Primary Expense Driver',
    insightDominantPayment: 'Main Income Source',
    insightTrend: 'Performance Explanation',
    insightActionableTip: 'Practical Shop Suggestion',
    insightRuleDisclaimer: 'Rule-based daily business observations. Real calculations from your data.',
    
    // Daily Closing
    closingTitle: 'Dukaan Shutter & Daily Closing',
    closingSubtitle: 'A memorable end-of-day ritual: verify physical cash, bank receipts, and net profit',
    closingStatusOpen: "Today's Ledger is Open",
    closingStatusClosed: "Today's Shutter Closed & Verified",
    closingBtnOpenModal: 'Evening Closing Ritual',
    closingMarkDoneBtn: 'Close Today\'s Shutter & Verify',
    closingReopenBtn: 'Re-open Ledger for New Late Entries',
    closingSummaryHeading: 'Day-End Financial Verification',
    closingCashTally: 'Physical Counter Cash Tally',
    closingCashTallyHelp: 'Cash in minus cash out. Count physical currency notes in your drawer and match this figure.',
    closingUPITally: 'Bank QR / UPI Total',
    closingUPITallyHelp: 'Direct bank receipts received via QR/UPI minus digital supplier payments.',
    closingChecklistHeading: 'Closing Checklist',
    closingCheck1: 'Physical cash in counter drawer verified against calculated net cash',
    closingCheck2: 'All customer sales and supplier invoices recorded',
    closingNoteLabel: 'Closing Note (Optional)',
    closingNotePlaceholder: 'e.g. ₹3,450 counted in cash drawer, ₹1,000 kept for morning change.',
    closingSuccessNotice: 'Today\'s Ledger Closed & Verified!',
    closingTimestampPrefix: 'Shutter closed at',
    
    // Add Transaction Screen
    addScreenTitle: 'Add New Transaction',
    addScreenSubtitle: 'Record daily sales, stock purchase or expense',
    addScreenTag: 'Screen 2: Entry Form',
    typeLabel: '1. Transaction Type',
    incomeType: 'Income (+)',
    incomeTypeSub: 'Shop sales, customer payment',
    expenseType: 'Expense (-)',
    expenseTypeSub: 'Stock purchase, bills, expenses',
    amountLabel: '2. Amount in ₹',
    amountCurrencyHint: 'Indian Rupees (INR)',
    quickAddLabel: 'Quick add:',
    categoryLabel: '3. Category',
    categoryTapHint: 'Tap to select',
    dateLabel: '4. Date',
    todayChip: 'Today',
    yesterdayChip: 'Yesterday',
    paymentLabel: '5. Payment Method',
    cashMethod: 'Cash',
    upiMethod: 'UPI / Online',
    descriptionLabel: '6. Description / Note',
    descriptionPlaceholder: 'e.g. Amul milk crate purchase, Ramesh counter payment',
    saveTransactionBtn: 'Save Transaction',
    cancelBtn: 'Cancel',
    backToDashboard: 'Back to Dashboard',
    
    // Form Validation Messages
    valAmountRequired: 'Amount is required. Please enter an amount.',
    valAmountValid: 'Amount must be a valid number.',
    valAmountGreaterZero: 'Amount must be greater than ₹0.',
    valCategoryRequired: 'Please choose a category.',
    valDateRequired: 'Please select a valid transaction date.',
    valPaymentRequired: 'Please select Cash or UPI.',
    formErrorsBanner: 'Please correct the highlighted errors below:',
    
    // History & Reports Screen
    historyTitle: 'Transaction History & Reports',
    historySubtitle: 'Grouped records and date-wise performance',
    searchPlaceholder: 'Search category or note (e.g. Sales, Amul, Rent)...',
    resetFiltersBtn: 'Reset Filters',
    dateRangeLabel: 'Date Range:',
    filterAllTime: 'All Time',
    filterToday: 'Today',
    filterYesterday: 'Yesterday',
    filterLast7: 'Last 7 Days',
    filterCustom: 'Custom Date...',
    typeFilterLabel: 'Transaction Type:',
    filterAll: 'All',
    filterIncomeOnly: 'Income Only',
    filterExpenseOnly: 'Expense Only',
    paymentFilterLabel: 'Payment Method:',
    filterCashOnly: 'Cash Only',
    filterUpiOnly: 'UPI Only',
    filteredSummaryTitle: 'Filtered Period Summary',
    transactionsCount: 'Transactions',
    noMatchingRecords: 'No matching transactions found',
    noMatchingSubtitle: 'Try adjusting your filters or search term.',
    clearFiltersBtn: 'Clear All Filters',
    itemsCount: 'items',
    itemCount: 'item',
    
    // Deletion Modal
    deleteModalTitle: 'Delete Transaction?',
    deleteModalSubtitle: 'Are you sure you want to delete this record?',
    deleteModalWarning: 'This record will be permanently removed. Today\'s totals and estimated profit will adjust immediately.',
    deleteModalConfirmBtn: 'Delete Record',
    deleteModalCancelBtn: 'Cancel',
    
    // Reset Demo Modal
    resetModalTitle: 'Reset Demonstration Data',
    resetModalSubtitle: 'Restore or clear prototype records',
    resetModalDesc: 'Do you want to reset your transactions back to the demonstration sample data, or start completely fresh with zero records?',
    resetModalRestoreBtn: 'Restore Sample Demo Transactions',
    resetModalClearAllBtn: 'Clear All (Start Fresh with 0 Records)',
    resetModalCancelBtn: 'Cancel',
    
    // Notifications
    toastTxSaved: 'Transaction Saved Successfully!',
    toastTxDeleted: 'Transaction Deleted',
    toastDemoRestored: 'Sample Demo Data Restored!',
    toastAllCleared: 'All Transactions Cleared',
    toastDayClosed: 'Evening Closing Completed!',
    toastDayReopened: 'Day Ledger Re-opened for New Entries',
    
    // Categories
    catSales: 'Sales / Retail Billing',
    catKhata: 'Customer Khata Received',
    catWholesale: 'Wholesale / Bulk Order',
    catServices: 'Services / Repair Charges',
    catOtherIncome: 'Other Income',
    catStock: 'Stock / Inventory Purchase',
    catRent: 'Shop Rent',
    catElectricity: 'Electricity & Utilities',
    catSalary: 'Staff Salary / Wages',
    catTransport: 'Transport & Delivery',
    catChai: 'Tea & Refreshments',
    catPackaging: 'Packaging & Bags',
    catRepairs: 'Shop Repairs & Maintenance',
    catOtherExpense: 'Other Business Expense',
    
    // Footer
    footerCopy: 'Dukaan Hisab • Personal Daily Business Companion',
    footerOffline: 'Offline-capable • Local Storage Persistence',
  },

  hi: {
    // Brand
    brandName: 'दुकान हिसाब',
    brandTagline: 'दुकानदार का दैनिक व्यापारिक साथी',
    demoBadge: 'दुकान साथी',
    
    // Navigation
    navDashboard: 'मेरी दुकान',
    navAdd: 'नया हिसाब',
    navHistory: 'बही-खाता व रिपोर्ट',
    navClosing: 'दैनिक क्लोजिंग',
    navResetDemo: 'डेमो रीसेट',
    
    // Business Pulse
    pulseTitle: 'दुकान की नब्ज (बिजनेस पल्स)',
    pulseDoingWell: 'बढ़िया चल रहा है',
    pulseNeedsAttention: 'ध्यान देने की जरूरत',
    pulseIncomplete: 'अधूरा हिसाब',

    // Today's Dukaan Story
    storyTitle: 'आज की दुकान की कहानी',
    storySubtitle: 'आपके वास्तविक लेन-देन के आधार पर दिन का सहज व सरल विवरण',
    storyEarned: 'दुकान की कमाई',
    storySpent: 'दुकान का खर्च',
    storyResult: 'आज का नतीजा',
    storyChannels: 'नकद व ऑनलाइन माध्यम',
    storyTrend: 'बिक्री का रुझान',
    storyAttention: 'जरूरी ध्यान',

    // Small Wins
    winsTitle: 'दैनिक हिसाब के मील के पत्थर',
    winsSubtitle: 'नियमित और अनुशासित बही-खाता रखने की अच्छी आदत को सम्मान',

    // Dashboard
    dashHeroTitle: 'आज की व्यापारिक यात्रा',
    dashHeroSubtitle: 'छोटे दुकानदारों का सरल व विश्वसनीय दैनिक व्यापारिक साथी',
    liveHisabBadge: 'लाइव बही',
    addTransactionBtn: '+ नया हिसाब जोड़ें',
    
    todayIncome: 'आज की कुल कमाई',
    todayExpenses: 'आज का कुल खर्च',
    estimatedProfit: 'अनुमानित मुनाफा',
    netLoss: 'कुल घाटा',
    totalTransactions: 'कुल लेन-देन',
    recordedToday: 'आज दर्ज किए गए',
    allTime: 'कुल इतिहास',
    clickForHistory: 'पूरा इतिहास देखने के लिए क्लिक करें',
    
    profitFormulaNote: '*अनुमानित दैनिक लाभ (कुल कमाई − कुल खर्च)। यह कोई सरकारी या ऑडिटेड लेखा नहीं है।',
    profitBadge: 'मुनाफे में',
    lossBadge: 'घाटे में',
    profitMargin: 'मार्जिन',
    
    // Ratio & Breakdown
    ratioTitle: 'कमाई और खर्चे का दैनिक संतुलन',
    ratioSubtitle: 'आज की कुल बिक्री व कुल खर्च का अनुपात',
    netProfitLabel: 'शुद्ध मुनाफा',
    netDeficitLabel: 'खर्च अधिक',
    ratioIncome: 'कमाई',
    ratioExpense: 'खर्च',
    noTransactionsToday: 'आज अभी तक कोई लेन-देन दर्ज नहीं किया गया है।',
    
    paymentMethodsTitle: 'आज का भुगतान माध्यम',
    paymentMethodsSubtitle: 'नकद गल्ला और ऑनलाइन बैंक खाते का विवरण',
    cashInCounter: 'नकद (दुकान गल्ला)',
    upiInBank: 'यूपीआई / ऑनलाइन (बैंक खाता)',
    inflow: 'आवक (+)',
    outflow: 'जावक (-)',
    netCash: 'गल्ले में शेष नकद',
    netUPI: 'बैंक खाते में शुद्ध जमा',
    
    recentTransactions: 'हाल के लेन-देन',
    recentTransactionsSubtitle: 'आज और हाल ही में दर्ज किए गए हिसाब',
    viewAll: 'सभी देखें',
    noRecentTransactions: 'कोई लेन-देन दर्ज नहीं है',
    noRecentSubtitle: 'नीचे दिए गए बटन पर क्लिक करके अपना पहला हिसाब दर्ज करें।',
    addFirstTransaction: 'पहला हिसाब जोड़ें',
    
    // Business Comparisons
    comparisonsTitle: 'व्यापारिक प्रदर्शन तुलना',
    comparisonsSubtitle: 'देखें कि आज का दिन पिछले दिनों की तुलना में कैसा रहा',
    compVsYesterday: 'कल की तुलना में',
    compVs5DaysAgo: '5 दिन पहले की तुलना में',
    compVsLastYear: 'पिछले साल आज की तुलना में',
    compNoData: 'इस तारीख के लिए कोई पुराना लेन-देन उपलब्ध नहीं है।',
    compHigher: 'अधिक',
    compLower: 'कम',
    compSame: 'समान',
    compIncomeChange: 'कमाई',
    compExpenseChange: 'खर्च',
    compProfitChange: 'अनुमानित मुनाफा',
    compThan: 'रहा बनिस्बत',
    
    // Business Insights
    insightsTitle: 'व्यापारिक समझ व व्यावहारिक सुझाव',
    insightsSubtitle: 'आपके वास्तविक लेन-देन के आधार पर तैयार उपयोगी विश्लेषण',
    insightTopExpense: 'सबसे बड़ा खर्च',
    insightDominantPayment: 'मुख्य आय माध्यम',
    insightTrend: 'बदलाव का कारण',
    insightActionableTip: 'दुकानदार के लिए सुझाव',
    insightRuleDisclaimer: 'यह विश्लेषण आपके दर्ज किए गए आंकड़ों पर आधारित नियमों से निकलता है।',
    
    // Daily Closing
    closingTitle: 'दुकान का शटर व दैनिक क्लोजिंग',
    closingSubtitle: 'दिन की समाप्ति का यादगार मिलान: गल्ले का नकद, बैंक जमा और मुनाफे का सत्यापन',
    closingStatusOpen: 'आज का हिसाब खुला है',
    closingStatusClosed: 'आज की दुकान का शटर बंद व सत्यापित',
    closingBtnOpenModal: 'शाम की क्लोजिंग परंपरा',
    closingMarkDoneBtn: 'दुकान का हिसाब बंद व सत्यापित करें',
    closingReopenBtn: 'नया देर रात का हिसाब जोड़ने हेतु बही पुनः खोलें',
    closingSummaryHeading: 'दिन के अंत का वित्तीय मिलान',
    closingCashTally: 'गल्ले का भौतिक नकद मिलान',
    closingCashTallyHelp: 'कुल नकद आवक घटाव नकद जावक। इस रकम को अपने गल्ले के रुपयों से मिलाएं।',
    closingUPITally: 'बैंक खाता व क्यूआर कोड जमा',
    closingUPITallyHelp: 'सीधे बैंक खाते में आया ऑनलाइन पैसा घटाव सप्लायर को ऑनलाइन भुगतान।',
    closingChecklistHeading: 'सत्यापन चेकलिस्ट',
    closingCheck1: 'गल्ले में मौजूद नकद की गिनती हिसाब से मेल खाती है',
    closingCheck2: 'दिन भर की सभी ग्राहक बिक्री व सप्लायर खर्चे दर्ज कर लिए गए हैं',
    closingNoteLabel: 'क्लोजिंग टिप्पणी (ऐच्छिक)',
    closingNotePlaceholder: 'उदा. गल्ले में ₹3,450 गिने गए, कल सुबह के लिए ₹1,000 छुट्टा रखा।',
    closingSuccessNotice: 'दुकान का हिसाब सफलतापूर्वक बंद व सत्यापित किया गया!',
    closingTimestampPrefix: 'शटर बंद किया गया समय:',
    
    // Add Transaction Screen
    addScreenTitle: 'नया लेन-देन दर्ज करें',
    addScreenSubtitle: 'दुकान की बिक्री, माल खरीद या अन्य खर्च लिखें',
    addScreenTag: 'फॉर्म: लेन-देन प्रविष्टि',
    typeLabel: '1. लेन-देन का प्रकार',
    incomeType: 'कमाई / आय (+)',
    incomeTypeSub: 'दुकान बिक्री, ग्राहक से उधारी वसूली',
    expenseType: 'खर्च / भुगतान (-)',
    expenseTypeSub: 'सामान खरीद, किराया, बिजली, मजदूरी',
    amountLabel: '2. रकम (भारतीय रुपये ₹)',
    amountCurrencyHint: 'भारतीय रुपये (INR)',
    quickAddLabel: 'तेज जोड़ें:',
    categoryLabel: '3. श्रेणी चुनें',
    categoryTapHint: 'चुनने के लिए टैप करें',
    dateLabel: '4. दिनांक',
    todayChip: 'आज',
    yesterdayChip: 'कल',
    paymentLabel: '5. भुगतान का माध्यम',
    cashMethod: 'नकद (गल्ला)',
    upiMethod: 'यूपीआई / ऑनलाइन',
    descriptionLabel: '6. विवरण / नोट',
    descriptionPlaceholder: 'उदा. अमूल दूध व ब्रेड खरीद, शर्मा जी से पुरानी उधारी वसूली',
    saveTransactionBtn: 'हिसाब सुरक्षित करें',
    cancelBtn: 'रद्द करें',
    backToDashboard: 'डैशबोर्ड पर वापस जाएं',
    
    // Form Validation Messages
    valAmountRequired: 'रकम दर्ज करना आवश्यक है। कृपया सही रकम डालें।',
    valAmountValid: 'रकम एक मान्य संख्या होनी चाहिए।',
    valAmountGreaterZero: 'रकम ₹0 से अधिक होनी चाहिए।',
    valCategoryRequired: 'कृपया एक श्रेणी का चयन करें।',
    valDateRequired: 'कृपया एक मान्य तारीख चुनें।',
    valPaymentRequired: 'कृपया नकद या यूपीआई में से एक चुनें।',
    formErrorsBanner: 'कृपया नीचे दर्शाई गई त्रुटियों को सुधारें:',
    
    // History & Reports Screen
    historyTitle: 'लेन-देन इतिहास व विस्तृत रिपोर्ट',
    historySubtitle: 'दिनांक अनुसार व्यवस्थित सभी लेन-देन और हिसाब',
    searchPlaceholder: 'श्रेणी या नोट खोजें (उदा. बिक्री, अमूल, किराया)...',
    resetFiltersBtn: 'फ़िल्टर हटाएं',
    dateRangeLabel: 'दिनांक सीमा:',
    filterAllTime: 'सभी समय',
    filterToday: 'आज',
    filterYesterday: 'कल',
    filterLast7: 'पिछले 7 दिन',
    filterCustom: 'विशेष तारीख...',
    typeFilterLabel: 'लेन-देन प्रकार:',
    filterAll: 'सभी',
    filterIncomeOnly: 'केवल कमाई',
    filterExpenseOnly: 'केवल खर्च',
    paymentFilterLabel: 'भुगतान माध्यम:',
    filterCashOnly: 'केवल नकद',
    filterUpiOnly: 'केवल यूपीआई',
    filteredSummaryTitle: 'चयनित अवधि का कुल हिसाब',
    transactionsCount: 'लेन-देन',
    noMatchingRecords: 'कोई मेल खाता लेन-देन नहीं मिला',
    noMatchingSubtitle: 'अपने फ़िल्टर बदलें या खोज शब्द साफ करें।',
    clearFiltersBtn: 'सभी फ़िल्टर साफ करें',
    itemsCount: 'आइटम',
    itemCount: 'आइटम',
    
    // Deletion Modal
    deleteModalTitle: 'क्या आप यह हिसाब हटाना चाहते हैं?',
    deleteModalSubtitle: 'यह रिकॉर्ड स्थायी रूप से हटा दिया जाएगा',
    deleteModalWarning: 'इस लेन-देन को हटाने से आज की कुल कमाई, खर्च और अनुमानित मुनाफा तुरंत पुनः परिकलित हो जाएगा।',
    deleteModalConfirmBtn: 'हिसाब हटाएं',
    deleteModalCancelBtn: 'रद्द करें',
    
    // Reset Demo Modal
    resetModalTitle: 'डेमो डेटा रीसेट करें',
    resetModalSubtitle: 'नमूना रिकॉर्ड पुनः लोड करें या साफ करें',
    resetModalDesc: 'क्या आप अपने हिसाब को प्रारंभिक डेमो डेटा पर रीसेट करना चाहते हैं, या बिल्कुल शून्य से शुरू करना चाहते हैं?',
    resetModalRestoreBtn: 'डेमो नमूना डेटा पुनः लोड करें',
    resetModalClearAllBtn: 'सब साफ करें (शून्य से नया खाता शुरू करें)',
    resetModalCancelBtn: 'रद्द करें',
    
    // Notifications
    toastTxSaved: 'हिसाब सफलतापूर्वक सुरक्षित कर लिया गया!',
    toastTxDeleted: 'लेन-देन हटा दिया गया',
    toastDemoRestored: 'डेमो नमूना डेटा सफलतापूर्वक पुनः स्थापित किया गया!',
    toastAllCleared: 'सभी रिकॉर्ड हटा दिए गए',
    toastDayClosed: 'शाम की क्लोजिंग सफलतापूर्वक पूरी हुई!',
    toastDayReopened: 'दैनिक क्लोजिंग पुनः खोल दी गई',
    
    // Categories
    catSales: 'दुकान बिक्री',
    catKhata: 'उधारी वसूली',
    catWholesale: 'थोक बिक्री',
    catServices: 'सेवा व रिपेयर',
    catOtherIncome: 'अन्य आय',
    catStock: 'माल / स्टॉक खरीद',
    catRent: 'दुकान किराया',
    catElectricity: 'बिजली व अन्य बिल',
    catSalary: 'वेतन व मजदूरी',
    catTransport: 'किराया व भाड़ा',
    catChai: 'चाय व नाश्ता',
    catPackaging: 'पैकिंग थैली व बॉक्स',
    catRepairs: 'दुकान मरम्मत',
    catOtherExpense: 'अन्य व्यापारिक खर्च',
    
    // Footer
    footerCopy: 'दुकान हिसाब • भारतीय खुदरा व्यापारियों का विश्वसनीय साथी',
    footerOffline: 'ऑफलाइन सक्षम • डेटा आपके ब्राउज़र में सुरक्षित',
  },

  od: {
    // Brand
    brandName: 'ଦୋକାନ ହିସାବ',
    brandTagline: 'ଦୋକାନୀଙ୍କ ଦୈନିକ ବ୍ୟବସାୟିକ ସାଥୀ',
    demoBadge: 'ଦୋକାନ ସାଥୀ',
    
    // Navigation
    navDashboard: 'ମୋ ଦୋକାନ',
    navAdd: 'ନୂଆ ହିସାବ',
    navHistory: 'ଖାତା ଓ ରିପୋର୍ଟ',
    navClosing: 'ଦୈନିକ କ୍ଲୋଜିଂ',
    navResetDemo: 'ଡେମୋ ରିସେଟ୍',
    
    // Business Pulse
    pulseTitle: 'ବ୍ୟବସାୟିକ ସ୍ଥିତି (ବିଜନେସ୍ ପଲ୍ସ)',
    pulseDoingWell: 'ଭଲ ଚାଲିଛି',
    pulseNeedsAttention: 'ଧ୍ୟାନ ଦେବା ଆବଶ୍ୟକ',
    pulseIncomplete: 'ଅଧୁରା ହିସାବ',

    // Today's Dukaan Story
    storyTitle: 'ଆଜିର ଦୋକାନ କାହାଣୀ',
    storySubtitle: 'ଆପଣଙ୍କ ପ୍ରକୃତ କାରବାରରୁ ସରଳ ଭାବରେ ପ୍ରସ୍ତୁତ ଦୈନିକ ଯାତ୍ରା',
    storyEarned: 'ଆଜିର ବିକ୍ରି',
    storySpent: 'ଆଜିର ଖର୍ଚ୍ଚ',
    storyResult: 'ଆଜିର ଫଳାଫଳ',
    storyChannels: 'ନଗଦ ଓ ୟୁପିଆଇ',
    storyTrend: 'ବିକ୍ରିର ଧାରା',
    storyAttention: 'ଜରୁରୀ ଧ୍ୟାନ',

    // Small Wins
    winsTitle: 'ଦୈନିକ ହିସାବର ମାଇଲଖୁଣ୍ଟ',
    winsSubtitle: 'ନିୟମିତ ଓ ଅନୁଶାସିତ ହିସାବ ରଖିବାର ଉତ୍ତମ ଅଭ୍ୟାସକୁ ସମ୍ମାନ',

    // Dashboard
    dashHeroTitle: 'ଆଜିର ବ୍ୟବସାୟିକ ଯାତ୍ରା',
    dashHeroSubtitle: 'ଛୋଟ ବ୍ୟବସାୟୀଙ୍କ ପାଇଁ ସରଳ ଓ ନିର୍ଭୁଲ ଦୈନିକ ବ୍ୟବସାୟିକ ସାଥୀ',
    liveHisabBadge: 'ଲାଇଭ୍ ଖାତା',
    addTransactionBtn: '+ ନୂଆ ହିସାବ ଯୋଡ଼ନ୍ତୁ',
    
    todayIncome: 'ଆଜିର ମୋଟ ଆୟ',
    todayExpenses: 'ଆଜିର ମୋଟ ଖର୍ଚ୍ଚ',
    estimatedProfit: 'ଆନୁମାନିକ ଲାଭ',
    netLoss: 'ନିଟ୍ କ୍ଷତି',
    totalTransactions: 'ମୋଟ କାରବାର',
    recordedToday: 'ଆଜି ରେକର୍ଡ ହୋଇଛି',
    allTime: 'ସର୍ବମୋଟ ଇତିହାସ',
    clickForHistory: 'ସମସ୍ତ ହିସାବ ଦେଖିବାକୁ କ୍ଲିକ୍ କରନ୍ତୁ',
    
    profitFormulaNote: '*ଆନୁମାନିକ ଦୈନିକ ଲାଭ (ଆୟ − ଖର୍ଚ୍ଚ)। ଏହା କୌଣସି ସରକାରୀ ବା ଅଡିଟ୍ ଲାଭ ନୁହେଁ।',
    profitBadge: 'ଲାଭରେ ଅଛି',
    lossBadge: 'କ୍ଷତିରେ ଅଛି',
    profitMargin: 'ମାର୍ଜିନ୍',
    
    // Ratio & Breakdown
    ratioTitle: 'ଆୟ ଓ ଖର୍ଚ୍ଚର ଦୈନିକ ସନ୍ତୁଳନ',
    ratioSubtitle: 'ଆଜିର ମୋଟ ବିକ୍ରି ଏବଂ ଖର୍ଚ୍ଚର ଅନୁପାତ',
    netProfitLabel: 'ନିଟ୍ ଲାଭ',
    netDeficitLabel: 'ଖର୍ଚ୍ଚ ଅଧିକ',
    ratioIncome: 'ଆୟ',
    ratioExpense: 'ଖର୍ଚ୍ଚ',
    noTransactionsToday: 'ଆଜି ପର୍ଯ୍ୟନ୍ତ କୌଣସି କାରବାର ରେକର୍ଡ କରାଯାଇ ନାହିଁ।',
    
    paymentMethodsTitle: 'ଆଜିର ପୈଠ ମାଧ୍ୟମ',
    paymentMethodsSubtitle: 'ନଗଦ କାଉଣ୍ଟର ଏବଂ ଅନଲାଇନ୍ ବ୍ୟାଙ୍କ ହିସାବ',
    cashInCounter: 'କାଉଣ୍ଟର ନଗଦ ଟଙ୍କା',
    upiInBank: 'ବ୍ୟାଙ୍କ ଖାତାରେ ୟୁପିଆଇ ଜମା',
    inflow: 'ଆସିଲା (+)',
    outflow: 'ଗଲା (-)',
    netCash: 'କାଉଣ୍ଟରରେ ବଳକା ନଗଦ',
    netUPI: 'ବ୍ୟାଙ୍କ ଜମା ନିଟ୍ ୟୁପିଆଇ',
    
    recentTransactions: 'ସାମ୍ପ୍ରତିକ କାରବାର',
    recentTransactionsSubtitle: 'ଆଜି ଓ ସଦ୍ୟ ରେକର୍ଡ ହୋଇଥିବା ହିସାବ',
    viewAll: 'ସବୁ ଦେଖନ୍ତୁ',
    noRecentTransactions: 'କୌଣସି କାରବାର ରେକର୍ଡ ହୋଇନାହିଁ',
    noRecentSubtitle: 'ତଳେ ଥିବା ବଟନ୍ କ୍ଲିକ୍ କରି ପ୍ରଥମ ହିସାବ ଲେଖନ୍ତୁ।',
    addFirstTransaction: 'ପ୍ରଥମ ହିସାବ ଲେଖନ୍ତୁ',
    
    // Business Comparisons
    comparisonsTitle: 'ବ୍ୟବସାୟିକ ପ୍ରଦର୍ଶନ ତୁଳନା',
    comparisonsSubtitle: 'ଆଜିର ବ୍ୟବସାୟ ପୂର୍ବ ଦିନମାନଙ୍କ ତୁଳନାରେ କିପରି ରହିଛି ଦେଖନ୍ତୁ',
    compVsYesterday: 'ଗତକାଲି ତୁଳନାରେ',
    compVs5DaysAgo: '୫ ଦିନ ପୂର୍ବ ତୁଳନାରେ',
    compVsLastYear: 'ଗତ ବର୍ଷ ଆଜି ଦିନ ତୁଳନାରେ',
    compNoData: 'ଏହି ତାରିଖ ପାଇଁ କୌଣସି ପୁରୁଣା ତଥ୍ୟ ରେକର୍ଡ ହୋଇନାହିଁ।',
    compHigher: 'ଅଧିକ',
    compLower: 'କମ୍',
    compSame: 'ସମାନ',
    compIncomeChange: 'ଆୟ',
    compExpenseChange: 'ଖର୍ଚ୍ଚ',
    compProfitChange: 'ଆନୁମାନିକ ଲାଭ',
    compThan: 'ରହିଛି ଅପେକ୍ଷାକୃତ',
    
    // Business Insights
    insightsTitle: 'ବ୍ୟବସାୟିକ ତଥ୍ୟ ଓ ଉପଯୋଗୀ ପରାମର୍ଶ',
    insightsSubtitle: 'ଆପଣଙ୍କ ପ୍ରକୃତ କାରବାରରୁ ଗଣନା କରାଯାଇଥିବା ବ୍ୟବହାରିକ ପରାମର୍ଶ',
    insightTopExpense: 'ସର୍ବାଧିକ ଖର୍ଚ୍ଚର କାରଣ',
    insightDominantPayment: 'ମୁଖ୍ୟ ଆୟ ମାଧ୍ୟମ',
    insightTrend: 'ପରିବର୍ତ୍ତନର କାରଣ',
    insightActionableTip: 'ଦୋକାନୀଙ୍କ ପାଇଁ ପରାମର୍ଶ',
    insightRuleDisclaimer: 'ଏହି ତଥ୍ୟ ଆପଣଙ୍କ ରେକର୍ଡ ଉପରେ ଆଧାରିତ ନିୟମରୁ ପ୍ରସ୍ତୁତ।',
    
    // Daily Closing
    closingTitle: 'ଦୋକାନ ଶଟର୍ ଓ ଦୈନିକ ହିସାବ ସମାପ୍ତି',
    closingSubtitle: 'ଦିନ ଶେଷର ମୁହୂର୍ତ୍ତ: କାଉଣ୍ଟର ନଗଦ, ବ୍ୟାଙ୍କ ଜମା ଓ ଲାଭର ଚୂଡ଼ାନ୍ତ ମିଳାଣ',
    closingStatusOpen: 'ଆଜିର ହିସାବ ଖାତା ଖୋଲା ଅଛି',
    closingStatusClosed: 'ଆଜିର ଦୋକାନ ଶଟର୍ ବନ୍ଦ ଓ ଯାଞ୍ଚ ସମ୍ପୂର୍ଣ୍ଣ',
    closingBtnOpenModal: 'ସନ୍ଧ୍ୟା କ୍ଲୋଜିଂ ପରମ୍ପରା',
    closingMarkDoneBtn: 'ଆଜିର ଦୋକାନ ଶଟର୍ ବନ୍ଦ କରନ୍ତୁ',
    closingReopenBtn: 'ନୂଆ ବିଳମ୍ବିତ ହିସାବ ପାଇଁ ଖାତା ପୁଣି ଖୋଲନ୍ତୁ',
    closingSummaryHeading: 'ଦିନ ଶେଷର ଆର୍ଥିକ ହିସାବ',
    closingCashTally: 'କାଉଣ୍ଟରର ପ୍ରକୃତ ନଗଦ ଟଙ୍କା ମିଳାଣ',
    closingCashTallyHelp: 'ମୋଟ ନଗଦ ଆୟ ବିୟୋଗ ନଗଦ ଖର୍ଚ୍ଚ। କାଉଣ୍ଟରରେ ଥିବା ଟଙ୍କା ସହ ଏହି ସଂଖ୍ୟା ମିଳାନ୍ତୁ।',
    closingUPITally: 'ବ୍ୟାଙ୍କ ଖାତା ଓ ଅନଲାଇନ୍ ଜମା',
    closingUPITallyHelp: 'କ୍ୟୁଆର/ୟୁପିଆଇ ମାଧ୍ୟମରେ ସିଧାସଳଖ ବ୍ୟାଙ୍କକୁ ଆସିଥିବା ଟଙ୍କା ବିୟୋଗ ଅନଲାଇନ୍ ଖର୍ଚ୍ଚ।',
    closingChecklistHeading: 'ଯାଞ୍ଚ ଚେକଲିଷ୍ଟ',
    closingCheck1: 'କାଉଣ୍ଟରରେ ଥିବା ନଗଦ ଟଙ୍କା ହିସାବ ସହ ମିଳିଲା',
    closingCheck2: 'ଦିନର ସମସ୍ତ ବିକ୍ରି ଓ ସପ୍ଲାୟର ଖର୍ଚ୍ଚ ରେକର୍ଡ କରାଯାଇଛି',
    closingNoteLabel: 'ଶେଷ ଟିପ୍ପଣୀ (ଇଚ୍ଛାଧୀନ)',
    closingNotePlaceholder: 'ଯଥା: କାଉଣ୍ଟରରେ ₹୩,୪୫୦ ମିଳିଲା, ସକାଳ ଖୁଚୁରା ପାଇଁ ₹୧,୦୦୦ ରଖାଗଲା।',
    closingSuccessNotice: 'ଆଜିର ଦୋକାନ ହିସାବ ସଫଳତାର ସହ ବନ୍ଦ ହେଲା!',
    closingTimestampPrefix: 'ଶଟର୍ ବନ୍ଦ ସମୟ:',
    
    // Add Transaction Screen
    addScreenTitle: 'ନୂତନ କାରବାର ଯୋଡ଼ନ୍ତୁ',
    addScreenSubtitle: 'ଦୋକାନ ବିକ୍ରି, ସାମଗ୍ରୀ କ୍ରୟ ବା ଖର୍ଚ୍ଚ ଲେଖନ୍ତୁ',
    addScreenTag: 'ଫର୍ମ: କାରବାର ପ୍ରବେଶ',
    typeLabel: '୧. କାରବାରର ପ୍ରକାର',
    incomeType: 'ଆୟ / ବିକ୍ରି (+)',
    incomeTypeSub: 'ଦୋକାନ ବିକ୍ରି, ଉଧାରୀ ଆଦାୟ',
    expenseType: 'ଖର୍ଚ୍ଚ / ପୈଠ (-)',
    expenseTypeSub: 'ଷ୍ଟକ୍ କ୍ରୟ, ଭଡ଼ା, ବିଜୁଳି, ଦରମା',
    amountLabel: '୨. ଟଙ୍କା ପରିମାଣ (₹)',
    amountCurrencyHint: 'ଭାରତୀୟ ଟଙ୍କା (INR)',
    quickAddLabel: 'ତୁରନ୍ତ ଯୋଡ଼ନ୍ତୁ:',
    categoryLabel: '୩. ବର୍ଗ ବାଛନ୍ତୁ',
    categoryTapHint: 'ବାଛିବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ',
    dateLabel: '୪. ତାରିଖ',
    todayChip: 'ଆଜି',
    yesterdayChip: 'ଗତକାଲି',
    paymentLabel: '୫. ପୈଠ ମାଧ୍ୟମ',
    cashMethod: 'ନଗଦ (କାଉଣ୍ଟର)',
    upiMethod: 'ୟୁପିଆଇ / ଅନଲାଇନ୍',
    descriptionLabel: '୬. ବିବରଣୀ / ନୋଟ୍',
    descriptionPlaceholder: 'ଯଥା: ଅମୂଲ କ୍ଷୀର କିଣା, ଶର୍ମାଜୀଙ୍କ ଉଧାରୀ ଟଙ୍କା ଆଦାୟ',
    saveTransactionBtn: 'ହିସାବ ସୁରକ୍ଷିତ କରନ୍ତୁ',
    cancelBtn: 'ବାତିଲ୍ କରନ୍ତୁ',
    backToDashboard: 'ଡ୍ୟାସବୋର୍ଡକୁ ଫେରନ୍ତୁ',
    
    // Form Validation Messages
    valAmountRequired: 'ଟଙ୍କା ପରିମାଣ ଦେବା ଆବଶ୍ୟକ। ଦୟାକରି ଲେଖନ୍ତୁ।',
    valAmountValid: 'ଟଙ୍କା ପରିମାଣ ଏକ ବୈଧ ସଂଖ୍ୟା ହେବା ଉଚିତ୍।',
    valAmountGreaterZero: 'ଟଙ୍କା ପରିମାଣ ₹୦ ରୁ ଅଧିକ ହେବା ଆବଶ୍ୟକ।',
    valCategoryRequired: 'ଦୟାକରି ଏକ ବର୍ଗ ବାଛନ୍ତୁ।',
    valDateRequired: 'ଦୟାକରି ଏକ ବୈଧ ତାରିଖ ବାଛନ୍ତୁ।',
    valPaymentRequired: 'ଦୟାକରି ନଗଦ ବା ୟୁପିଆଇ ମଧ୍ୟରୁ ଗୋଟିଏ ବାଛନ୍ତୁ।',
    formErrorsBanner: 'ଦୟାକରି ତଳେ ଥିବା ତ୍ରୁଟିଗୁଡ଼ିକ ସୁଧାରନ୍ତୁ:',
    
    // History & Reports Screen
    historyTitle: 'କାରବାର ଇତିହାସ ଓ ରିପୋର୍ଟ',
    historySubtitle: 'ତାରିଖ ଅନୁସାରେ ସଜାଯାଇଥିବା ସମସ୍ତ ହିସାବ',
    searchPlaceholder: 'ବର୍ଗ ବା ନୋଟ୍ ଖୋଜନ୍ତୁ (ଯଥା: ବିକ୍ରି, ଅମୂଲ, ଭଡ଼ା)...',
    resetFiltersBtn: 'ଫିଲ୍ଟର୍ ହଟାନ୍ତୁ',
    dateRangeLabel: 'ତାରିଖ ସୀମା:',
    filterAllTime: 'ସବୁ ସମୟ',
    filterToday: 'ଆଜି',
    filterYesterday: 'ଗତକାଲି',
    filterLast7: 'ଗତ ୭ ଦିନ',
    filterCustom: 'ନିର୍ଦ୍ଦିଷ୍ଟ ତାରିଖ...',
    typeFilterLabel: 'କାରବାର ପ୍ରକାର:',
    filterAll: 'ସବୁ',
    filterIncomeOnly: 'କେବଳ ଆୟ',
    filterExpenseOnly: 'କେବଳ ଖର୍ଚ୍ଚ',
    paymentFilterLabel: 'ପୈଠ ମାଧ୍ୟମ:',
    filterCashOnly: 'କେବଳ ନଗଦ',
    filterUpiOnly: 'କେବଳ ୟୁପିଆଇ',
    filteredSummaryTitle: 'ଚୟନିତ ସମୟର ମୋଟ ହିସାବ',
    transactionsCount: 'କାରବାର',
    noMatchingRecords: 'କୌଣସି ମେଳ ଖାଉଥିବା ହିସାବ ମିଳିଲା ନାହିଁ',
    noMatchingSubtitle: 'ଫିଲ୍ଟର୍ ପରିବର୍ତ୍ତନ କରନ୍ତୁ ବା ସର୍ଚ୍ଚ ସଫା କରନ୍ତୁ।',
    clearFiltersBtn: 'ସମସ୍ତ ଫିଲ୍ଟର୍ ହଟାନ୍ତୁ',
    itemsCount: 'ଟି ଆଇଟମ୍',
    itemCount: 'ଟି ଆଇଟମ୍',
    
    // Deletion Modal
    deleteModalTitle: 'ଏହି ହିସାବ ହଟାଇବାକୁ ଚାହାଁନ୍ତି କି?',
    deleteModalSubtitle: 'ଏହି ରେକର୍ଡ ସବୁଦିନ ପାଇଁ ଲିଭାଇ ଦିଆଯିବ',
    deleteModalWarning: 'ଏହି କାରବାର ହଟାଇବା ଦ୍ୱାରା ଆଜିର ମୋଟ ଆୟ, ଖର୍ଚ୍ଚ ଓ ଆନୁମାନିକ ଲାଭ ତୁରନ୍ତ ପୁନର୍ଗଣନା ହେବ।',
    deleteModalConfirmBtn: 'ହିସାବ ହଟାନ୍ତୁ',
    deleteModalCancelBtn: 'ବାତିଲ୍ କରନ୍ତୁ',
    
    // Reset Demo Modal
    resetModalTitle: 'ଡେମୋ ତଥ୍ୟ ରିସେଟ୍ କରନ୍ତୁ',
    resetModalSubtitle: 'ନମୁନା ହିସାବ ପୁନଃସ୍ଥାପନ କରନ୍ତୁ କିମ୍ବା ସଫା କରନ୍ତୁ',
    resetModalDesc: 'ଆପଣ ଆପଣଙ୍କ ଖାତାକୁ ପ୍ରାରମ୍ଭିକ ଡେମୋ ତଥ୍ୟରେ ରିସେଟ୍ କରିବାକୁ ଚାହାଁନ୍ତି କି ଶୂନ୍ୟରୁ ନୂଆ ଖାତା ଆରମ୍ଭ କରିବାକୁ ଚାହାଁନ୍ତି?',
    resetModalRestoreBtn: 'ଡେମୋ ନମୁନା ତଥ୍ୟ ପୁନଃସ୍ଥାପନ କରନ୍ତୁ',
    resetModalClearAllBtn: 'ସବୁ ସଫା କରନ୍ତୁ (ଶୂନ୍ୟରୁ ନୂଆ ଖାତା)',
    resetModalCancelBtn: 'ବାତିଲ୍ କରନ୍ତୁ',
    
    // Notifications
    toastTxSaved: 'ହିସାବ ସଫଳତାର ସହ ସୁରକ୍ଷିତ ହେଲା!',
    toastTxDeleted: 'କାରବାର ହଟାଇ ଦିଆଗଲା',
    toastDemoRestored: 'ଡେମୋ ନମୁନା ତଥ୍ୟ ପୁନଃସ୍ଥାପନ କରାଗଲା!',
    toastAllCleared: 'ସମସ୍ତ ରେକର୍ଡ ସଫା କରାଗଲା',
    toastDayClosed: 'ସନ୍ଧ୍ୟା କ୍ଲୋଜିଂ ସଫଳତାର ସହ ବନ୍ଦ ହେଲା!',
    toastDayReopened: 'ଦୈନିକ ହିସାବ ପୁନର୍ବାର ଖୋଲାଗଲା',
    
    // Categories
    catSales: 'ଦୋକାନ ବିକ୍ରି',
    catKhata: 'ଉଧାରୀ ଆଦାୟ',
    catWholesale: 'ହୋଲସେଲ୍ / ଥୋକ ବିକ୍ରି',
    catServices: 'ସେବା ଓ ମରାମତି',
    catOtherIncome: 'ଅନ୍ୟାନ୍ୟ ଆୟ',
    catStock: 'ସାମଗ୍ରୀ / ଷ୍ଟକ୍ କ୍ରୟ',
    catRent: 'ଦୋକାନ ଭଡ଼ା',
    catElectricity: 'ବିଜୁଳି ଓ ଅନ୍ୟାନ୍ୟ ବିଲ୍',
    catSalary: 'କର୍ମଚାରୀ ଦରମା',
    catTransport: 'ପରିବହନ / ଭଡ଼ା',
    catChai: 'ଚାହା ଓ ଜଳଖିଆ',
    catPackaging: 'ପ୍ୟାକେଜିଂ ଥଳି',
    catRepairs: 'ଦୋକାନ ମରାମତି',
    catOtherExpense: 'ଅନ୍ୟାନ୍ୟ ଖର୍ଚ୍ଚ',
    
    // Footer
    footerCopy: 'ଦୋକାନ ହିସାବ • ଭାରତୀୟ ଖୁଚୁରା ବ୍ୟବସାୟୀଙ୍କ ଦୈନିକ ସାଥୀ',
    footerOffline: 'ଅଫଲାଇନ୍ ସକ୍ଷମ • ତଥ୍ୟ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ସୁରକ୍ଷିତ',
  }
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'od', name: 'Odia', native: 'ଓଡ଼ିଆ' },
];

export function translate(key, lang = 'en') {
  const langTable = TRANSLATIONS[lang] || TRANSLATIONS.en;
  if (langTable[key] !== undefined) {
    return langTable[key];
  }
  return TRANSLATIONS.en[key] || key;
}

export function getCategoryLabel(categoryId, lang = 'en') {
  const map = {
    'Sales': 'catSales',
    'Khata Payment': 'catKhata',
    'Wholesale': 'catWholesale',
    'Services': 'catServices',
    'Other Income': 'catOtherIncome',
    'Stock Purchase': 'catStock',
    'Shop Rent': 'catRent',
    'Electricity & Bills': 'catElectricity',
    'Staff Salary': 'catSalary',
    'Transport': 'catTransport',
    'Chai & Snacks': 'catChai',
    'Packaging': 'catPackaging',
    'Repairs': 'catRepairs',
    'Other Expense': 'catOtherExpense',
  };

  const translationKey = map[categoryId];
  if (translationKey) {
    return translate(translationKey, lang);
  }
  return categoryId;
}
