import React from 'react';
import { Settings, RefreshCw, Train } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Header = ({ onSync }) => {
  const { setIsSettingsOpen, newsItems } = useApp();

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary-600 p-2 rounded-lg">
            <Train className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Railway Newsletter Generator</h1>
            <p className="text-sm text-gray-500">
              {newsItems.length} news items available
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onSync}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Sync
          </button>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="btn-secondary flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
