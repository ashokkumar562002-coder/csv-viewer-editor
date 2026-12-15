# CSV Viewer & Editor

A lightweight, browser-based tool for opening and editing CSV, TSV and TXT files. Files are processed locally in your browser; no account, server upload or build step is required.

## Features
- Open CSV, TSV and TXT files using file picker or drag and drop
- Detect common delimiters
- Search across all columns
- Sort columns
- Edit cells directly in the table
- Undo recent edits
- Export updated data as CSV or JSON
- Responsive desktop and mobile layout

## Run locally
Open `index.html` in a modern browser.

## Deploy
This repository uses the GitHub Actions workflow in `.github/workflows/static.yml`. Push changes to `main` or run the workflow manually from the Actions tab. The workflow publishes the repository root to GitHub Pages.

## SEO files
- `robots.txt` allows search crawlers and points to the sitemap.
- `sitemap.xml` lists the public GitHub Pages URL.

## Privacy
The selected file is read and processed in your browser. Its contents are not uploaded to a backend.
