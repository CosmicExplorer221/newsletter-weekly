# Railway Newsletter Generator

A React web application for creating professional railway industry newsletters. Built for Arti, an ETCS consultant and MIRSE member, this tool helps curate railway news and generate engaging content for multiple platforms.

## Features

### MVP (Current Version)

- **Three-Column Interface**
  - Left: Browse and filter news items
  - Center: Select and curate news with drag-and-drop ordering
  - Right: Preview generated newsletter content

- **News Management**
  - Search and filter by categories, status, and date range
  - Smart warnings for selection quality
  - Track news usage across newsletters

- **AI-Powered Content Generation**
  - Generates 4 content formats simultaneously:
    - LinkedIn Post (3000 char optimized)
    - LinkedIn Article (1000-1500 words)
    - Substack Newsletter (1500-2000 words)
    - NotebookLM Audio-Optimized Markdown
  - Uses Claude Sonnet 4 for high-quality, context-aware content
  - Customizable commentary for each news item

- **Professional Output**
  - Real-time word count and reading time estimates
  - LinkedIn post preview showing first 3 lines
  - Hashtag extraction
  - Copy to clipboard and download functionality

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Claude API key from [console.anthropic.com](https://console.anthropic.com/)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd newsletter-weekly
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

### Initial Setup

1. Click the **Settings** button in the top right
2. Enter your Claude API key (required for content generation)
3. Optionally configure:
   - Notion integration token
   - Notion database IDs
   - Google Drive file ID
   - Default filters and preferences

## Usage

### Basic Workflow

1. **Browse News** (Left Panel)
   - Use search to find specific topics
   - Filter by categories: Infrastructure, Technology, Rolling Stock, etc.
   - Filter by status: New, Selected, Used, Archived
   - Adjust date range (default: last 7 days)

2. **Select & Curate** (Center Panel)
   - Click "Add to selection" on any news item
   - Drag to reorder selected items
   - Add expert commentary for personalized insights
   - Minimum 3 items recommended

3. **Generate Newsletter** (Center Panel)
   - Click "Generate Newsletter" when ready
   - Wait ~30-60 seconds for all 4 formats
   - Progress updates will appear

4. **Review & Use** (Right Panel)
   - Switch between format tabs
   - Review stats (word count, reading time, characters)
   - Preview LinkedIn post's first 3 lines
   - Copy to clipboard or download

### Tips for Best Results

- **Selection**: Choose 5-7 items for optimal newsletter length
- **Variety**: Mix different categories for broader appeal
- **Commentary**: Add your expert insights to personalize content
- **Order**: Place most important news first (it influences the narrative)

## Mock Data

The app currently uses 10 sample railway news items covering:
- EU infrastructure investments
- ETCS technology updates
- National railway developments
- Industry trends and innovations

To replace with your own data:
1. Edit `src/data/mockNews.js`
2. Follow the same data structure
3. Restart the app

## Planned Features

### Phase 2 - Integrations
- Google Drive OAuth and automatic news fetching
- Notion database sync for news archive
- Load and save newsletter drafts to Notion
- Template management system

### Phase 3 - Advanced Features
- Analytics dashboard
- Content history and versioning
- Readability scoring
- Link validation
- Duplicate detection
- Export to multiple formats (.md, .docx)

## Tech Stack

- **Frontend**: React 18 with hooks
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI**: Claude Sonnet 4 API
- **Build Tool**: Vite
- **Future**: Notion API, Google Drive API, Dexie.js

## Project Structure

```
newsletter-weekly/
├── src/
│   ├── components/        # React components
│   │   ├── Header.jsx
│   │   ├── NewsCard.jsx
│   │   ├── NewsListPanel.jsx
│   │   ├── SelectionPanel.jsx
│   │   ├── OutputPanel.jsx
│   │   ├── SettingsModal.jsx
│   │   └── Toast.jsx
│   ├── contexts/          # React Context for state
│   │   └── AppContext.jsx
│   ├── data/              # Mock data and constants
│   │   └── mockNews.js
│   ├── utils/             # Helper functions
│   │   ├── claudeApi.js
│   │   └── newsFilters.js
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## API Configuration

### Claude API

The app uses the Claude API for content generation. You'll need:
- Model: `claude-sonnet-4-20250514`
- Max tokens: 4000
- Temperature: 0.7

Get your API key: https://console.anthropic.com/

### Notion Integration (Optional)

For future Notion sync functionality:
1. Create an integration at https://www.notion.so/my-integrations
2. Share your databases with the integration
3. Copy database IDs from database URLs

### Google Drive (Optional)

For future auto-sync from Google Docs:
1. Enable Google Drive API
2. Create OAuth 2.0 credentials
3. Use scope: `https://www.googleapis.com/auth/drive.readonly`

## Development

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Contributing

This is a personal project for Arti's newsletter workflow. If you have suggestions or find bugs, please open an issue.

## License

Private project - All rights reserved.

## Acknowledgments

- Built with React and Tailwind CSS
- AI content generation powered by Anthropic's Claude
- Icons by Lucide

---

**Version**: 0.1.0 (MVP)
**Last Updated**: November 2025
