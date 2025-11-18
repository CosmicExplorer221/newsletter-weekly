# Setup Instructions for Railway Newsletter Generator

## Prerequisites

Before you begin, make sure you have:
- **Node.js** (version 18 or higher) - Download from https://nodejs.org/
- **Git** - Download from https://git-scm.com/
- A **Claude API key** - Get from https://console.anthropic.com/

## First Time Setup

### Step 1: Clone the Repository

Open Command Prompt (CMD) or PowerShell and run:

```bash
git clone https://github.com/CosmicExplorer221/newsletter-weekly.git
cd newsletter-weekly
```

### Step 2: Checkout the Development Branch

```bash
git checkout claude/railway-newsletter-generator-01Vn42s9Q7HjHvQonMirjWLT
```

### Step 3: Run the Application

Double-click **start.bat** or run in CMD:

```bash
start.bat
```

This will:
- Automatically install dependencies (first time only)
- Start the development server
- Open your browser to http://localhost:3000

### Step 4: Configure Your API Key

1. Click the **Settings** button (top right)
2. Enter your Claude API key in the "Claude API Key" field
3. Click **Save Settings**

You're ready to go! 🚀

---

## Daily Use

### Starting the Application

Just double-click **start.bat** - that's it!

### Stopping the Application

Press **Ctrl+C** in the command window, then press Y to confirm.

---

## Updating the Application

When new features are added, update your local copy:

### Option 1: Use the Update Script (Easiest)

Double-click **update.bat** or run:

```bash
update.bat
```

### Option 2: Manual Git Commands

```bash
git fetch origin
git pull origin claude/railway-newsletter-generator-01Vn42s9Q7HjHvQonMirjWLT
npm install
```

---

## Git Commands Reference

### Clone the Repository
```bash
git clone https://github.com/CosmicExplorer221/newsletter-weekly.git
```

### Check Current Branch
```bash
git branch
```

### Switch to Development Branch
```bash
git checkout claude/railway-newsletter-generator-01Vn42s9Q7HjHvQonMirjWLT
```

### Pull Latest Changes
```bash
git pull origin claude/railway-newsletter-generator-01Vn42s9Q7HjHvQonMirjWLT
```

### Check Repository Status
```bash
git status
```

### View Recent Changes
```bash
git log --oneline -10
```

---

## Troubleshooting

### "npm is not recognized"
- Install Node.js from https://nodejs.org/
- Restart your command prompt after installation

### "git is not recognized"
- Install Git from https://git-scm.com/
- Restart your command prompt after installation

### Port 3000 Already in Use
- Close any other applications using port 3000
- Or kill the process:
  ```bash
  netstat -ano | findstr :3000
  taskkill /PID <PID_NUMBER> /F
  ```

### Application Won't Start
1. Delete the `node_modules` folder
2. Run `start.bat` again to reinstall dependencies

### Changes Not Appearing After Update
1. Stop the server (Ctrl+C)
2. Run `update.bat`
3. Run `start.bat` again

---

## File Structure

```
newsletter-weekly/
├── start.bat          ← Double-click this to run the app
├── update.bat         ← Double-click this to update
├── SETUP.md          ← This file
├── README.md         ← Full documentation
├── package.json      ← Project configuration
└── src/              ← Application code
    ├── components/   ← UI components
    ├── contexts/     ← State management
    ├── data/         ← Mock data
    └── utils/        ← Helper functions
```

---

## Getting Your Claude API Key

1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Navigate to "API Keys" section
4. Click "Create Key"
5. Copy the key (starts with `sk-ant-...`)
6. Paste it in the Settings modal in the app

**Important:** Keep your API key secret! Don't share it with anyone.

---

## Production Build

To create a production build:

```bash
npm run build
```

Output will be in the `dist/` folder.

To preview the production build:

```bash
npm run preview
```

---

## Need Help?

- Check the full README.md for detailed documentation
- Review the mock data in `src/data/mockNews.js`
- Ensure your Claude API key is valid and has credits

---

**Last Updated:** November 2025
**Version:** 0.1.0 (MVP)
