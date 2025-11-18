import React, { useEffect } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Header from './components/Header';
import NewsListPanel from './components/NewsListPanel';
import SelectionPanel from './components/SelectionPanel';
import OutputPanel from './components/OutputPanel';
import SettingsModal from './components/SettingsModal';
import Toast from './components/Toast';
import { mockNewsData } from './data/mockNews';

const AppContent = () => {
  const { setNewsItems, showToast } = useApp();

  useEffect(() => {
    // Load mock data on mount
    setNewsItems(mockNewsData);
    showToast('Loaded 10 news items from mock data', 'info');
  }, []);

  const handleSync = () => {
    // For now, just reload the mock data
    setNewsItems(mockNewsData);
    showToast('Synced successfully! (using mock data)', 'success');
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <Header onSync={handleSync} />

      {/* Main Layout - Three Columns */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - News List */}
        <div className="w-1/3 min-w-[350px] max-w-[500px] flex-shrink-0">
          <NewsListPanel />
        </div>

        {/* Center Panel - Selection */}
        <div className="w-1/4 min-w-[300px] max-w-[400px] flex-shrink-0">
          <SelectionPanel />
        </div>

        {/* Right Panel - Output */}
        <div className="flex-1 min-w-[400px]">
          <OutputPanel />
        </div>
      </div>

      {/* Modals */}
      <SettingsModal />

      {/* Toast Notifications */}
      <Toast />
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
