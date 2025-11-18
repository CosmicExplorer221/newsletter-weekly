import React, { useMemo } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import NewsCard from './NewsCard';
import { filterNews, getNewsStats } from '../utils/newsFilters';
import { CATEGORY_OPTIONS, STATUS_OPTIONS } from '../data/mockNews';

const NewsListPanel = () => {
  const { newsItems, filters, updateFilters, selectedNews } = useApp();

  const filteredNews = useMemo(() => {
    return filterNews(newsItems, filters);
  }, [newsItems, filters]);

  const stats = useMemo(() => {
    return getNewsStats(filteredNews);
  }, [filteredNews]);

  const selectedIds = useMemo(() => {
    return new Set(selectedNews.map(item => item.news_id));
  }, [selectedNews]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Filters Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-gray-500" />
          <h2 className="font-semibold text-gray-900">News Library</h2>
          <span className="ml-auto text-sm text-gray-500">
            {filteredNews.length} items
          </span>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search news..."
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            className="input-field w-full pl-9"
          />
        </div>

        {/* Date Range */}
        <div className="mb-3">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Date Range
          </label>
          <select
            value={filters.dateRange}
            onChange={(e) => updateFilters({ dateRange: parseInt(e.target.value) })}
            className="input-field w-full text-sm"
          >
            <option value={7}>Last 7 days</option>
            <option value={14}>Last 14 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
            <option value={0}>All time</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="mb-3">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Status
          </label>
          <div className="flex flex-wrap gap-2">
            {STATUS_OPTIONS.map(status => (
              <label key={status} className="flex items-center gap-1 text-sm">
                <input
                  type="checkbox"
                  checked={filters.status.includes(status)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      updateFilters({ status: [...filters.status, status] });
                    } else {
                      updateFilters({ status: filters.status.filter(s => s !== status) });
                    }
                  }}
                  className="rounded text-primary-600 focus:ring-primary-500"
                />
                <span className="text-gray-700">{status}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-3">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Categories
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_OPTIONS.map(category => (
              <button
                key={category}
                onClick={() => {
                  if (filters.categories.includes(category)) {
                    updateFilters({ categories: filters.categories.filter(c => c !== category) });
                  } else {
                    updateFilters({ categories: [...filters.categories, category] });
                  }
                }}
                className={`px-2 py-1 text-xs rounded transition-colors ${
                  filters.categories.includes(category)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category} ({stats.categoryCounts[category] || 0})
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Sort by
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => updateFilters({ sortBy: e.target.value })}
            className="input-field w-full text-sm"
          >
            <option value="date">Date Added (Newest)</option>
            <option value="publish_date">Publish Date</option>
            <option value="title">Title (A-Z)</option>
            <option value="category">Category</option>
          </select>
        </div>

        {/* Stats */}
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex gap-4 text-xs text-gray-600">
            <div>
              <span className="font-medium text-green-600">{stats.new}</span> New
            </div>
            <div>
              <span className="font-medium text-yellow-600">{stats.selected}</span> Selected
            </div>
            <div>
              <span className="font-medium text-red-600">{stats.used}</span> Used
            </div>
          </div>
        </div>
      </div>

      {/* News List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {filteredNews.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Filter className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-sm">No news items match your filters</p>
          </div>
        ) : (
          filteredNews.map(news => (
            <NewsCard
              key={news.news_id}
              news={news}
              isSelected={selectedIds.has(news.news_id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default NewsListPanel;
