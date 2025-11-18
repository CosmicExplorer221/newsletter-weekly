import React, { useState } from 'react';
import { Calendar, Tag, ExternalLink, ChevronDown, ChevronUp, Plus } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { formatDate, getRelativeTime } from '../utils/newsFilters';

const NewsCard = ({ news, isSelected }) => {
  const { addToSelection } = useApp();
  const [isExpanded, setIsExpanded] = useState(false);

  const statusBadgeClass = {
    New: 'badge-new',
    Selected: 'badge-selected',
    Used: 'badge-used',
    Archived: 'badge bg-gray-100 text-gray-600'
  };

  return (
    <div className={`news-card ${isSelected ? 'ring-2 ring-primary-500' : ''}`}>
      <div className="flex items-start gap-3">
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-gray-900 leading-tight flex-1">
              {news.title}
            </h3>
            <span className={statusBadgeClass[news.status]}>
              {news.status}
            </span>
          </div>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-2">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{getRelativeTime(news.date_added)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Tag className="w-3 h-3" />
              <span>{news.categories.join(', ')}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {news.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                {tag}
              </span>
            ))}
          </div>

          {/* Summary */}
          <p className="text-sm text-gray-700 mb-3">
            {isExpanded ? news.summary : `${news.summary.slice(0, 150)}...`}
          </p>

          {/* Expanded Content */}
          {isExpanded && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-sm text-gray-600 whitespace-pre-line">
                {news.full_content}
              </p>
              <a
                href={news.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 mt-2"
              >
                Read original <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Used in newsletter warning */}
          {news.status === 'Used' && news.used_in_newsletter && (
            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
              Already used in {news.used_in_newsletter} on {formatDate(news.date_used)}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 mt-3">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs text-gray-600 hover:text-gray-900 flex items-center gap-1"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-3 h-3" /> Show less
                </>
              ) : (
                <>
                  <ChevronDown className="w-3 h-3" /> Read more
                </>
              )}
            </button>

            {!isSelected && (
              <button
                onClick={() => addToSelection(news)}
                className="ml-auto text-xs btn-primary flex items-center gap-1 px-3 py-1"
              >
                <Plus className="w-3 h-3" /> Add to selection
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
