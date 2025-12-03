# Quick Start Guide - Running the Website

## Step-by-Step Instructions

### Prerequisites
Make sure you have Node.js installed on your computer.
- Download from: https://nodejs.org/
- Install the LTS (Long Term Support) version
- Verify installation by opening terminal/command prompt and typing:
  ```bash
  node --version
  npm --version
  ```

### Step 1: Open Terminal/Command Prompt

**Windows:**
- Press `Win + R`
- Type `cmd` and press Enter
- OR search for "Command Prompt" in Start Menu

**Mac:**
- Press `Cmd + Space`
- Type "Terminal" and press Enter

**Linux:**
- Press `Ctrl + Alt + T`

### Step 2: Navigate to Website Folder

```bash
cd "C:\Users\user\OneDrive\Documents\AL JAAMI\website"
```

**Note:** Adjust the path if your folder is in a different location.

### Step 3: Install Dependencies

```bash
npm install
```

This will install all required packages. Wait for it to complete (may take 2-5 minutes).

### Step 4: Start the Website

```bash
npm start
```

The website will automatically open in your browser at:
**http://localhost:3000**

If it doesn't open automatically, manually open your browser and go to:
**http://localhost:3000**

### Step 5: View the Website

You should see the Al Jaami Global Quran Institute website with:
- Home page
- Navigation menu
- All pages working

### To Stop the Website

Press `Ctrl + C` in the terminal/command prompt.

---

## Alternative: Using Visual Studio Code

If you're using VS Code:

1. Open VS Code
2. Open the `website` folder in VS Code
3. Open the integrated terminal: `View` → `Terminal` (or press `` Ctrl + ` ``)
4. Run:
   ```bash
   npm install
   npm start
   ```

---

## Troubleshooting

### Error: "npm is not recognized"
- Node.js is not installed or not in PATH
- Reinstall Node.js from https://nodejs.org/

### Error: "Cannot find module"
- Run `npm install` again in the website folder

### Port 3000 already in use
- Close other applications using port 3000
- OR set a different port:
  ```bash
  set PORT=3001 && npm start
  ```
  Then open: http://localhost:3001

### Website not loading
- Make sure the terminal shows "Compiled successfully!"
- Check browser console for errors (F12)
- Try clearing browser cache

---

## Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized version in the `build` folder that you can deploy to any hosting service.



