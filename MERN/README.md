# JustBuy Grocery Delivery – MERN Folder

## Overview
The **MERN** directory contains the front‑end assets (HTML, CSS, JavaScript) that power the JustBuy grocery‑delivery prototype.  It is a lightweight, static front‑end that can be served by any HTTP server and talks to the back‑end API (MongoDB + Express) located elsewhere in the project.

## Prerequisites
- **Node.js** (v18 or later) – provides the `npm`/`npx` commands used to serve the files.
- A running back‑end API (the MERN back‑end) that exposes the required endpoints (e.g., `/api/products`, `/api/auth`).
- Optional: **Git** if you want to clone the repo.

## Getting Started
1. **Clone the repository (if you haven't already)**
   ```bash
   git clone https://github.com/<your‑org>/justbuy.git
   cd justbuy/JustBuy\ Grocery\ delivery\ site/MERN
   ```

2. **Install a simple static server** (only needed once)
   ```bash
   npm install -g serve   # or any static server of your choice
   ```

3. **Serve the folder**
   ```bash
   # From the MERN directory
   serve .
   ```
   This will start a development server (by default on http://localhost:3000). Open the URL in your browser to view the app.

   *Alternative:* If you prefer not to install a global package, you can use `npx`:
   ```bash
   npx serve .
   ```

4. **Open the application**
   - Navigate to `http://localhost:3000/index.html` (or the root URL shown by the server). 
   - The site will load the static assets and make API calls to the back‑end. Ensure the back‑end is reachable (adjust `API_BASE_URL` in `cd.js` if needed).

## Development Tips
- **Live reload** – If you want automatic browser refresh on file changes, use a tool like `live-server`:
  ```bash
  npm install -g live-server
  live-server .
  ```
- **Editing** – All markup lives in the HTML files (`index.html`, `login.html`, etc.).  JavaScript logic is in `cd.js` and other `.js` files.  Styles are in `style.css` and `login.css`.
- **Environment variables** – The front‑end expects an environment variable `API_BASE_URL` to be set in the JavaScript configuration. Modify `cd.js` accordingly before testing against a different back‑end.

## Troubleshooting
| Issue | Fix |
|-------|-----|
| **404 on API calls** | Verify the back‑end server is running and that `API_BASE_URL` points to the correct host/port. |
| **Styles not loading** | Ensure `style.css` and `login.css` are correctly linked in the HTML files (relative paths). |
| **Images missing** | All image assets are located in the same folder; keep the folder structure intact when moving the project. |

---
*Happy coding!*
