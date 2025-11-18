import React, { useState } from 'react';
import { X, Eye, EyeOff, Check, Key, Database, FileText } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const SettingsModal = () => {
  const { settings, updateSettings, isSettingsOpen, setIsSettingsOpen } = useApp();
  const [showApiKey, setShowApiKey] = useState(false);
  const [activeTab, setActiveTab] = useState('connections');
  const [localSettings, setLocalSettings] = useState(settings);

  if (!isSettingsOpen) return null;

  const handleSave = () => {
    updateSettings(localSettings);
    setIsSettingsOpen(false);
  };

  const handleClose = () => {
    setLocalSettings(settings); // Reset to saved settings
    setIsSettingsOpen(false);
  };

  const tabs = [
    { id: 'connections', label: 'API Connections', icon: Key },
    { id: 'databases', label: 'Notion Databases', icon: Database },
    { id: 'preferences', label: 'Preferences', icon: FileText }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Settings</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          {/* API Connections Tab */}
          {activeTab === 'connections' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-4">API Keys</h3>

                {/* Claude API Key */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Claude API Key *
                  </label>
                  <div className="relative">
                    <input
                      type={showApiKey ? 'text' : 'password'}
                      value={localSettings.claudeApiKey}
                      onChange={(e) => setLocalSettings({ ...localSettings, claudeApiKey: e.target.value })}
                      placeholder="sk-ant-..."
                      className="input-field w-full pr-20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Required for newsletter generation. Get your API key from{' '}
                    <a
                      href="https://console.anthropic.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:underline"
                    >
                      console.anthropic.com
                    </a>
                  </p>
                </div>

                {/* Notion Token */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notion Integration Token
                  </label>
                  <input
                    type="password"
                    value={localSettings.notionToken}
                    onChange={(e) => setLocalSettings({ ...localSettings, notionToken: e.target.value })}
                    placeholder="secret_..."
                    className="input-field w-full"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Optional: For syncing with Notion databases. Create an integration at{' '}
                    <a
                      href="https://www.notion.so/my-integrations"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:underline"
                    >
                      notion.so/my-integrations
                    </a>
                  </p>
                </div>

                {/* Google Drive File ID */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Google Drive File ID
                  </label>
                  <input
                    type="text"
                    value={localSettings.googleDriveFileId}
                    onChange={(e) => setLocalSettings({ ...localSettings, googleDriveFileId: e.target.value })}
                    placeholder="1a2b3c4d5e6f..."
                    className="input-field w-full"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Optional: Google Doc file ID for auto-syncing news items
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Notion Databases Tab */}
          {activeTab === 'databases' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  Notion Database IDs
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  These are optional. If configured, the app will sync data with your Notion databases.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      News Archive Database ID
                    </label>
                    <input
                      type="text"
                      value={localSettings.notionNewsDbId}
                      onChange={(e) => setLocalSettings({ ...localSettings, notionNewsDbId: e.target.value })}
                      placeholder="a1b2c3d4e5f6..."
                      className="input-field w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Newsletter Archive Database ID
                    </label>
                    <input
                      type="text"
                      value={localSettings.notionNewsletterDbId}
                      onChange={(e) => setLocalSettings({ ...localSettings, notionNewsletterDbId: e.target.value })}
                      placeholder="a1b2c3d4e5f6..."
                      className="input-field w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Newsletter Templates Database ID
                    </label>
                    <input
                      type="text"
                      value={localSettings.notionTemplatesDbId}
                      onChange={(e) => setLocalSettings({ ...localSettings, notionTemplatesDbId: e.target.value })}
                      placeholder="a1b2c3d4e5f6..."
                      className="input-field w-full"
                    />
                  </div>
                </div>

                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-800">
                  <p className="font-medium mb-1">How to find Database IDs:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Open your database in Notion</li>
                    <li>Click "Share" and copy the link</li>
                    <li>The database ID is the 32-character string in the URL</li>
                    <li>Example: notion.so/workspace/<strong>a1b2c3d4e5f6...</strong>?v=...</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  Default Filters
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default Date Range
                    </label>
                    <select
                      value={localSettings.defaultDateRange}
                      onChange={(e) => setLocalSettings({ ...localSettings, defaultDateRange: parseInt(e.target.value) })}
                      className="input-field w-full"
                    >
                      <option value={7}>Last 7 days</option>
                      <option value={14}>Last 14 days</option>
                      <option value={30}>Last 30 days</option>
                      <option value={90}>Last 90 days</option>
                      <option value={0}>All time</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={localSettings.autoSync}
                        onChange={(e) => setLocalSettings({ ...localSettings, autoSync: e.target.checked })}
                        className="rounded text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        Auto-sync from Google Drive on app load
                      </span>
                    </label>
                  </div>

                  <div>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={localSettings.darkMode}
                        onChange={(e) => setLocalSettings({ ...localSettings, darkMode: e.target.checked })}
                        className="rounded text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        Dark mode (coming soon)
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 flex items-center justify-between bg-gray-50">
          <div className="text-xs text-gray-500">
            * Required for core functionality
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="btn-primary flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
