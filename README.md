# Country Search App

A small React + Vite application that lets you search countries, filter by region, sort results, and view detailed information (including bordering countries). This project uses the REST Countries API and demonstrates routing, filtering, and responsive UI.

---

## Screenshot

![App screenshot](public/screenshot.svg)

---

## Features

- Search countries by name, region, or ISO code
- Filter by independence status (Independent / Dependent)
- Sort results (A → Z / Z → A)
- Country details page with border navigation
- Responsive card-based UI with equal-height cards and hover interactions

## Quick start

1. Install dependencies:

   npm install

2. Start dev server:

   npm run dev

3. Build for production:

   npm run build

## Notes

- Recommended Node.js: **>= 20.19** for best compatibility with Vite v7
- API used: https://restcountries.com/v3.1/all (filtered by requested fields)

## Contributing

Feel free to open issues or PRs. Suggested improvements:

- Persist search and filters in URL
- Preload countries into App-level state for faster navigation
- Add unit tests and CI pipeline

---

Created by Mahir Charoliya
