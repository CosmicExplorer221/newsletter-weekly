import React from 'react';
import { FileText, Copy, Download, Eye, Linkedin, Mail, Mic } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { countWords, estimateReadingTime, extractHashtags } from '../utils/claudeApi';

const OutputPanel = () => {
  const { generatedContent, activeTab, setActiveTab, isGenerating, showToast } = useApp();

  const tabs = [
    { id: 'linkedinPost', label: 'LinkedIn Post', icon: Linkedin },
    { id: 'linkedinArticle', label: 'LinkedIn Article', icon: FileText },
    { id: 'substackNewsletter', label: 'Substack', icon: Mail },
    { id: 'notebookLM', label: 'NotebookLM', icon: Mic }
  ];

  const currentContent = generatedContent[activeTab] || '';
  const wordCount = countWords(currentContent);
  const readingTime = estimateReadingTime(currentContent);
  const charCount = currentContent.length;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentContent);
    showToast('Copied to clipboard!', 'success');
  };

  const downloadContent = () => {
    const blob = new Blob([currentContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `newsletter-${activeTab}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Downloaded!', 'success');
  };

  // Get hashtags for LinkedIn post
  const hashtags = activeTab === 'linkedinPost' && currentContent
    ? extractHashtags(currentContent)
    : [];

  // Character limit for LinkedIn post
  const linkedinPostLimit = 3000;
  const isOverLimit = activeTab === 'linkedinPost' && charCount > linkedinPostLimit;

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const hasContent = generatedContent[tab.id];
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {hasContent && (
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        {isGenerating ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Generating newsletter content...</p>
              <p className="text-sm text-gray-500 mt-1">This may take a minute</p>
            </div>
          </div>
        ) : !currentContent ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-500">
              <Eye className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm">No content generated yet</p>
              <p className="text-xs mt-1">Select news items and click Generate</p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Stats Bar */}
            <div className="border-b border-gray-200 p-3 flex items-center justify-between text-xs text-gray-600">
              <div className="flex items-center gap-4">
                <div>
                  <span className="font-medium">{wordCount}</span> words
                </div>
                {activeTab === 'linkedinPost' ? (
                  <div className={isOverLimit ? 'text-red-600 font-medium' : ''}>
                    <span className="font-medium">{charCount}</span> / {linkedinPostLimit} characters
                    {isOverLimit && ' (over limit!)'}
                  </div>
                ) : (
                  <div>
                    <span className="font-medium">{readingTime}</span> min read
                  </div>
                )}
                {hashtags.length > 0 && (
                  <div>
                    <span className="font-medium">{hashtags.length}</span> hashtags
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyToClipboard}
                  className="btn-secondary text-xs px-3 py-1 flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  Copy
                </button>
                <button
                  onClick={downloadContent}
                  className="btn-secondary text-xs px-3 py-1 flex items-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  Download
                </button>
              </div>
            </div>

            {/* LinkedIn Post Preview - First 3 lines */}
            {activeTab === 'linkedinPost' && (
              <div className="border-b border-gray-200 p-3 bg-blue-50">
                <p className="text-xs font-medium text-gray-700 mb-1">
                  Preview (first 3 lines visible before "...see more"):
                </p>
                <div className="text-sm text-gray-900">
                  {currentContent.split('\n').slice(0, 3).join('\n')}
                  {currentContent.split('\n').length > 3 && (
                    <span className="text-gray-500">...see more</span>
                  )}
                </div>
              </div>
            )}

            {/* Content */}
            <div className="p-6">
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-gray-900 leading-relaxed">
                  {currentContent}
                </pre>
              </div>
            </div>

            {/* Hashtags Section for LinkedIn */}
            {activeTab === 'linkedinPost' && hashtags.length > 0 && (
              <div className="border-t border-gray-200 p-3 bg-gray-50">
                <p className="text-xs font-medium text-gray-700 mb-2">Extracted Hashtags:</p>
                <div className="flex flex-wrap gap-2">
                  {hashtags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white border border-gray-200 rounded text-xs text-primary-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Info */}
      {currentContent && !isGenerating && (
        <div className="border-t border-gray-200 p-3 bg-white">
          <div className="text-xs text-gray-500 text-center">
            Generated content • Ready to copy or download
          </div>
        </div>
      )}
    </div>
  );
};

export default OutputPanel;
