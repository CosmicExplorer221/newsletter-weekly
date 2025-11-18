import React, { useState } from 'react';
import { List, Trash2, MessageSquare, GripVertical, Sparkles, AlertCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { generateAllFormats } from '../utils/claudeApi';

const SelectionPanel = () => {
  const {
    selectedNews,
    removeFromSelection,
    reorderSelection,
    updateCommentary,
    clearSelection,
    setGeneratedContent,
    setIsGenerating,
    settings,
    showToast
  } = useApp();

  const [draggedIndex, setDraggedIndex] = useState(null);
  const [expandedCommentary, setExpandedCommentary] = useState(new Set());

  const handleDragStart = (index) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderSelection(draggedIndex, index);
      setDraggedIndex(index);
    }
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const toggleCommentary = (newsId) => {
    const newExpanded = new Set(expandedCommentary);
    if (newExpanded.has(newsId)) {
      newExpanded.delete(newsId);
    } else {
      newExpanded.add(newsId);
    }
    setExpandedCommentary(newExpanded);
  };

  const handleGenerate = async () => {
    if (!settings.claudeApiKey) {
      showToast('Please configure Claude API key in Settings', 'error');
      return;
    }

    if (selectedNews.length < 3) {
      showToast('Please select at least 3 news items', 'warning');
      return;
    }

    setIsGenerating(true);
    try {
      const results = await generateAllFormats(
        selectedNews,
        settings.claudeApiKey,
        {},
        (format, index, total) => {
          showToast(`Generating ${format}... (${index + 1}/${total})`, 'info');
        }
      );
      setGeneratedContent(results);
      showToast('All formats generated successfully!', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border-x border-gray-200">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <List className="w-4 h-4 text-gray-500" />
            <h2 className="font-semibold text-gray-900">Selection</h2>
            <span className="text-sm text-gray-500">
              ({selectedNews.length} items)
            </span>
          </div>
          {selectedNews.length > 0 && (
            <button
              onClick={clearSelection}
              className="text-xs text-gray-600 hover:text-red-600"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Warnings */}
        {selectedNews.length > 0 && (
          <div className="space-y-2">
            {selectedNews.length < 3 && (
              <div className="flex items-start gap-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Select at least 3 items for a quality newsletter</span>
              </div>
            )}
            {selectedNews.length > 12 && (
              <div className="flex items-start gap-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-800">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Too many items selected. Maximum 12 recommended.</span>
              </div>
            )}
          </div>
        )}

        {/* Generate Button */}
        {selectedNews.length >= 3 && (
          <button
            onClick={handleGenerate}
            className="w-full mt-3 btn-primary flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Generate Newsletter
          </button>
        )}
      </div>

      {/* Selected Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {selectedNews.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <List className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-sm">No items selected</p>
            <p className="text-xs mt-1">Add news from the left panel</p>
          </div>
        ) : (
          selectedNews.map((news, index) => (
            <div
              key={news.news_id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`bg-white border border-gray-200 rounded-lg p-3 cursor-move hover:shadow-md transition-shadow ${
                draggedIndex === index ? 'opacity-50' : ''
              }`}
            >
              {/* Header */}
              <div className="flex items-start gap-2 mb-2">
                <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-medium text-gray-500">#{index + 1}</span>
                    <button
                      onClick={() => removeFromSelection(news.news_id)}
                      className="text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 leading-tight mt-1">
                    {news.title}
                  </h3>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {news.categories.map(cat => (
                      <span key={cat} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Commentary Toggle */}
              <button
                onClick={() => toggleCommentary(news.news_id)}
                className="text-xs text-primary-600 hover:text-primary-700 flex items-center gap-1 mt-2"
              >
                <MessageSquare className="w-3 h-3" />
                {expandedCommentary.has(news.news_id) ? 'Hide' : 'Add'} commentary
              </button>

              {/* Commentary Input */}
              {expandedCommentary.has(news.news_id) && (
                <textarea
                  value={news.commentary || ''}
                  onChange={(e) => updateCommentary(news.news_id, e.target.value)}
                  placeholder="Add your expert commentary or notes about this news item..."
                  className="input-field w-full mt-2 text-sm"
                  rows={3}
                />
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer Stats */}
      {selectedNews.length > 0 && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="text-xs text-gray-600">
            <div className="flex justify-between mb-1">
              <span>Total items:</span>
              <span className="font-medium">{selectedNews.length}</span>
            </div>
            <div className="flex justify-between">
              <span>With commentary:</span>
              <span className="font-medium">
                {selectedNews.filter(n => n.commentary).length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectionPanel;
