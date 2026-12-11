# Little Bouquet — Full Bakery Website

A responsive multi-section bakery showcase built with React, Vite and Tailwind CSS.

## Sections
- Top contact bar and sticky navigation
- Full-width hero banner
- About / welcome section
- Bakery statistics strip
- Filterable cake menu with WhatsApp product enquiries
- Promotional banner
- Team / chef cards
- Signature cake feature
- Customer review layout
- Custom cake enquiry form that opens WhatsApp
- Contact section and footer

## Run locally
1. Open this folder in VS Code.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Before publishing
In `src/App.jsx`, replace `WHATSAPP_NUMBER = '91XXXXXXXXXX'` with the actual bakery WhatsApp number (country code + number, digits only). Replace the sample email, address, phone, cake names/prices, chef names and review text with verified business information. Replace stock images with the bakery's own licensed photography.

## Build
Run `npm run build`. The production output is in `dist/`.
Netlify settings: build command `npm run build`, publish directory `dist`.
