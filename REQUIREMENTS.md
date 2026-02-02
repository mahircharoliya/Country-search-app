# Project Requirements & Setup

## Node.js

- Recommended: **Node.js >= 20.19** (Vite v7 recommends Node 20.19+ or 22.12+).

## Install

1. Install dependencies:
   npm install

2. Run dev server:
   npm run dev

3. Build for production:
   npm run build

## Key dependencies

- react
- react-dom
- axios
- react-router-dom
- vite

## Notes

- If you see a Vite warning about Node version, upgrade Node or use a tool like `nvm`/`nvs` to select a newer runtime.
- Add any environment variables to an `.env` file and do not commit them.

## Troubleshooting

- If `npm run dev` fails, run `npm ci` to install cleanly or delete `node_modules` and reinstall.
- To create a GitHub repository and push your code, follow the steps below.
