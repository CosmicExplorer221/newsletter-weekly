import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Settings state
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('app_settings');
    return saved ? JSON.parse(saved) : {
      claudeApiKey: '',
      notionToken: '',
      notionNewsDbId: '',
      notionNewsletterDbId: '',
      notionTemplatesDbId: '',
      googleDriveFileId: '',
      defaultDateRange: 7,
      defaultCategories: [],
      autoSync: false,
      darkMode: false
    };
  });

  // News and selection state
  const [newsItems, setNewsItems] = useState([]);
  const [selectedNews, setSelectedNews] = useState([]);
  const [generatedContent, setGeneratedContent] = useState({
    linkedinPost: '',
    linkedinArticle: '',
    substackNewsletter: '',
    notebookLM: ''
  });

  // UI state
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('linkedinPost');
  const [toast, setToast] = useState(null);

  // Filters state
  const [filters, setFilters] = useState({
    search: '',
    dateRange: 7,
    categories: [],
    status: ['New', 'Selected'],
    sortBy: 'date'
  });

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('app_settings', JSON.stringify(settings));
  }, [settings]);

  // Update settings
  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Add news to selection
  const addToSelection = (newsItem) => {
    if (selectedNews.find(item => item.news_id === newsItem.news_id)) {
      showToast('Item already in selection', 'warning');
      return;
    }
    if (selectedNews.length >= 12) {
      showToast('Maximum 12 items can be selected', 'warning');
      return;
    }
    setSelectedNews(prev => [...prev, { ...newsItem, commentary: '' }]);
    showToast('Added to selection', 'success');
  };

  // Remove from selection
  const removeFromSelection = (newsId) => {
    setSelectedNews(prev => prev.filter(item => item.news_id !== newsId));
  };

  // Reorder selection
  const reorderSelection = (fromIndex, toIndex) => {
    setSelectedNews(prev => {
      const newSelection = [...prev];
      const [removed] = newSelection.splice(fromIndex, 1);
      newSelection.splice(toIndex, 0, removed);
      return newSelection;
    });
  };

  // Update commentary for selected item
  const updateCommentary = (newsId, commentary) => {
    setSelectedNews(prev =>
      prev.map(item =>
        item.news_id === newsId ? { ...item, commentary } : item
      )
    );
  };

  // Clear selection
  const clearSelection = () => {
    setSelectedNews([]);
    showToast('Selection cleared', 'info');
  };

  // Show toast notification
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Update filters
  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const value = {
    // Settings
    settings,
    updateSettings,
    isSettingsOpen,
    setIsSettingsOpen,

    // News and selection
    newsItems,
    setNewsItems,
    selectedNews,
    addToSelection,
    removeFromSelection,
    reorderSelection,
    updateCommentary,
    clearSelection,

    // Generated content
    generatedContent,
    setGeneratedContent,
    isGenerating,
    setIsGenerating,

    // UI state
    activeTab,
    setActiveTab,
    toast,
    showToast,

    // Filters
    filters,
    updateFilters
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
