# Country Search App

A small React + Vite application that lets you search countries, filter by region, sort results, and view detailed information (including bordering countries). This project uses the REST Countries API and demonstrates routing, filtering, and responsive UI.

---

## Screenshots

<table>
<tr>
<td align="center"><img src="screenshot/Home.png" alt="Home" width="320"><br>Home</td>
<td align="center"><img src="screenshot/Search.png" alt="Search" width="320"><br>Search</td>
<td align="center"><img src="screenshot/Sort.png" alt="Sort" width="320"><br>Sort</td>
</tr>
<tr>
<td align="center"><img src="screenshot/Ascending.png" alt="Ascending" width="320"><br>Ascending</td>
<td align="center"><img src="screenshot/Decending.png" alt="Descending" width="320"><br>Descending</td>
<td align="center"><img src="screenshot/Deatail.png" alt="Detail" width="320"><br>Detail</td>
</tr>
<tr>
<td align="center"><img src="screenshot/Region.png" alt="Region" width="320"><br>Region</td>
<td></td>
<td></td>
</tr>
</table>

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
