# What I Built — 2026

A curated interactive developer time capsule for Shivam Patil, prepared for the DEV New Year Challenge: Build Your 2026 Archive.

## Run
Open `index.html` with a current browser, or run `python -m http.server 8000` in this directory. No packages, backend, API key, payment or browser-side external API request are required.

## Features
- Search, topic filters, chronological sorting and an interactive monthly distribution chart.
- Project detail dialogs with source links, first and last recorded dates, counts, and editorial lessons.
- Export a portable JSON snapshot; responsive interface and reduced-motion support.

## Data provenance
`archive-data.js` contains a deliberately curated selection of 11 public repositories. On 31 December 2026, each repository's default-branch history was queried with GitHub's commits API (`per_page=100`). The first and last returned author dates (UTC), and number of returned entries, are stored. No selected repository reached the page limit. Counts can include merges and are NOT a GitHub contributions total. The archive covers recorded highlights in October–December, not the full year, and deliberately does not invent missing activity. Descriptions use repository READMEs, repository names, and known project context. The editorial lessons are proposed interpretations rather than measured achievements. No private repository data or credentials are included.

## Technical notes
The data is decoupled from the UI for easy reuse. Search, filters, sort, stats, and chart all derive from the same local snapshot. Keyboard-accessible native controls, accessible labels, and native dialog semantics are used. Source is static and can be hosted independently.

AI assistance was used to create and implement this archive and prepare submission text. No special technology prize is claimed.
