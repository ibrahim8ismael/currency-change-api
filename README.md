## Currency Converter (Next.js)

A simple and fast currency converter built with Next.js (App Router) and Tailwind CSS. It uses the free Frankfurter API for live exchange rates, supports swapping currencies, and shows the computed result instantly.

![App preview](./photo.png)

### Features
- **Live rates**: Powered by the free `https://api.frankfurter.app` API
- **Instant conversion**: Converts as you type
- **Swap**: One-click swap between from/to currencies
- **Responsive UI**: Tailwind-based, works on mobile and desktop
- **Quick link to source**: Floating GitHub button

### Getting started
1. Clone the repository
   - `git clone https://github.com/ibrahim8ismael/currency-change-api`
2. Install dependencies
   - `npm install`
3. Start the dev server
   - `npm run dev`
4. Open in your browser
   - `http://localhost:3000`

No API keys needed. The app fetches rates from Frankfurter directly from the browser.

### How to use
- Enter an amount
- Select the "From" and "To" currencies
- Use the swap button to flip them
- Read the live rate and converted amount below the form

### Tech stack
- Next.js 14 (App Router)
- Tailwind CSS
- Frankfurter API for exchange rates

### Notes
- The free Frankfurter API has standard reliability and latency for public services; if you experience rate limiting, wait a moment and try again.
- You can update the GitHub link for the floating button in `src/app/page.js` (`GITHUB_URL`).


