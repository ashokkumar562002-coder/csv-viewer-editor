# CSV Desk — Free Online CSV Viewer & Editor

A lightweight browser-based tool for opening and editing CSV, TSV and TXT files. No account, server upload, database or build step is required.

Developed by [Ashok Sharma](https://ashoksharma.42web.io/), web developer. Visit the portfolio for more projects and contact details.

## Features
- Open CSV, TSV and TXT files using the file picker or drag and drop
- Detect common delimiters
- Search across all columns
- Sort columns
- Edit cells directly in the table
- Undo recent edits
- Export updated data as CSV or JSON
- Responsive desktop and mobile layout
- Files are processed locally in your browser

## Run locally
Open `index.html` in a modern browser. The current interface, styles and application logic are bundled in `index.html` so the hosted page has no external runtime dependencies.

## Deploy
The repository uses `.github/workflows/static.yml`. Every push to `main` automatically publishes the repository root to GitHub Pages. You can also run the workflow manually from the Actions tab.

## Search engine files
- `robots.txt` allows search crawlers and points to the sitemap.
- `sitemap.xml` lists the public GitHub Pages URL.

## Privacy
The selected file is read and processed in the browser. Its contents are not uploaded to a backend.
