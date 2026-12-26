# RateDekho

**Know the rate. Check the bill. Pay smarter.**

An independent Indian gold and silver information website with a jewellery price calculator, old gold calculator, making charges calculator and three-way quotation comparison. It needs no database, API key or paid service.

**Built with:** Astro, TypeScript, plain CSS, a little browser JavaScript, Vitest for tests. The font (Inter, open licence) is bundled with the site.



## 1. Install Node.js

1. Go to https://nodejs.org and download the **LTS** installer (version 22.12 or newer).
2. Run it and accept the default options.
3. Open a new terminal (Windows: "Command Prompt"; Mac: "Terminal") and type:

```
node -v
npm -v
```

Each should print a version number.

## 2. Open the project in VS Code

1. Install VS Code from https://code.visualstudio.com
2. Unzip the project file.
3. In VS Code choose **File → Open Folder** and pick the `ratedekho` folder (the one containing `package.json`).
4. Choose **Terminal → New Terminal**. Type all commands below in that panel.

## 3. Install and run

```
npm install
npm run dev
```

Open http://localhost:4321 in your browser. Saved changes appear automatically. Press `Ctrl + C` to stop.

## 4. Check before publishing

```
npm run check         # finds type and template errors
npm run test          # tests the calculator formulas and rate data rules
npm run build         # creates the finished website in the dist folder
npm run check:links   # checks links and SEO tags (run after build)
npm run preview       # view the finished build locally
```
