/**
 * Filter and sort news items based on criteria
 */

export const filterNews = (newsItems, filters) => {
  let filtered = [...newsItems];

  // Search filter
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(item =>
      item.title.toLowerCase().includes(searchLower) ||
      item.summary.toLowerCase().includes(searchLower) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
      item.categories.some(cat => cat.toLowerCase().includes(searchLower))
    );
  }

  // Status filter
  if (filters.status && filters.status.length > 0) {
    filtered = filtered.filter(item => filters.status.includes(item.status));
  }

  // Category filter
  if (filters.categories && filters.categories.length > 0) {
    filtered = filtered.filter(item =>
      item.categories.some(cat => filters.categories.includes(cat))
    );
  }

  // Date range filter
  if (filters.dateRange) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - filters.dateRange);
    filtered = filtered.filter(item => new Date(item.date_added) >= cutoffDate);
  }

  // Sort
  filtered = sortNews(filtered, filters.sortBy);

  return filtered;
};

export const sortNews = (newsItems, sortBy) => {
  const sorted = [...newsItems];

  switch (sortBy) {
    case 'date':
      return sorted.sort((a, b) => new Date(b.date_added) - new Date(a.date_added));

    case 'publish_date':
      return sorted.sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date));

    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));

    case 'category':
      return sorted.sort((a, b) => {
        const catA = a.categories[0] || '';
        const catB = b.categories[0] || '';
        return catA.localeCompare(catB);
      });

    default:
      return sorted;
  }
};

/**
 * Get statistics about filtered news
 */
export const getNewsStats = (newsItems) => {
  return {
    total: newsItems.length,
    new: newsItems.filter(item => item.status === 'New').length,
    selected: newsItems.filter(item => item.status === 'Selected').length,
    used: newsItems.filter(item => item.status === 'Used').length,
    categoryCounts: newsItems.reduce((acc, item) => {
      item.categories.forEach(cat => {
        acc[cat] = (acc[cat] || 0) + 1;
      });
      return acc;
    }, {})
  };
};

/**
 * Format date for display
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Get relative time (e.g., "2 days ago")
 */
export const getRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now - date;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  return formatDate(dateString);
};
