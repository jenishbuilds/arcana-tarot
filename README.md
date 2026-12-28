# Arcana: React + Tailwind tarot site

## Start (3 steps)
1. Unzip this folder anywhere (for example your Desktop).
2. Open a terminal INSIDE this folder (click the folder's address bar, type `cmd`, press Enter) and run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:5173 in Chrome.

Needs Node.js 20 or newer (https://nodejs.org, LTS version).
Ignore the "vulnerabilities" message after npm install. Do NOT run `npm audit fix --force`.

## Unlimited credits (admin test mode)
The file `.env.local` contains `VITE_ADMIN=true`, so you have unlimited credits.
Set it to `VITE_ADMIN=false` (or delete the file) for normal credits, then restart `npm run dev`.
IMPORTANT: remove this file before you build and publish the site.

## Pages
/                           Home
/spread_types/day           Card of the day
/spread_types/yesno         Yes/No Reading
/spread_types/choice        Two Choices Reading
/spread_types/love          Love reading
/spread_types/relationship  Relationship Reading
/spread_types/question      Question Reading
/spread_types/month         Month-Ahead Reading
/purchases                  Credits
/purchases/credits          Credit packs (demo: no payment is taken)
/terms  /privacy  /cookies  Legal pages (DRAFTS: have them reviewed before launch)
/contact                    Contact
anything else               404 page

## Where to edit
- src/config.js           your site name, email and demo prices
- src/index.css           colours and fonts
- src/lib/deck.js         reading types, card positions, costs
- src/lib/interpret.js    reading text (swap for a real AI later, on a server)
- src/data/cards.js       the 78 cards (images are in public/cards)
- src/data/faq.js         FAQ questions

## Publish
`npm run build` creates the `dist` folder. Upload it to Netlify or Vercel
(public/_redirects and vercel.json make direct links like /spread_types/love work).
