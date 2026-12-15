# CSV Viewer & Editor

A browser-based CSV and TSV viewer/editor. No server, database, account or build process is required.

## Files

- `index.html` — page structure
- `styles.css` — responsive layout and table styling
- `app.js` — file parsing, editing, search, sorting, undo and exports

## Run locally

Open `index.html` in a modern browser.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Features

- Open CSV, TSV and TXT files
- Drag and drop file support
- Detect common separators
- Search across all columns
- Sort columns
- Edit cells directly
- Undo recent edits
- Export the visible rows to CSV or JSON
- Responsive layout for desktop and mobile

All file processing takes place in the browser. Files are not sent to a server.
