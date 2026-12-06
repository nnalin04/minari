# Minari menu website

A web copy of the printed Minari menu (`Minari Menu_21x28cm - updated.pdf`), built for guests who scan the table QR code.
Plain HTML, CSS and JavaScript. No backend, no build step.

## Open it

Double-click `index.html`, or upload this whole `menu-site` folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or your own server). Point the table QR code at the hosted address.

## Change dishes and prices

Everything on the menu lives in **`menu-data.js`**. Open it in any text editor.

- **Change a price:** find the dish and edit the number in `price: "299"`.
- **Add a dish:** copy a dish line, paste it where it should appear, change the words. Keep the comma at the end.
- **Remove a dish:** delete its line.
- **Veg or non-veg:** `diet: "veg"` shows a green dot, `diet: "nonveg"` a red dot. The Veg / Non-veg filter uses this.
- **Bestseller:** add `bestseller: true`.
- **Phone numbers and social links:** at the top of the file.

Save and refresh the page. If the menu goes blank, a comma or quote is probably missing on the line you edited.

## Change the About and Offers text

These rarely change, so they are written directly in `index.html` (look for the `About` and `Offers` comments).

## Things to check in the printed menu

These are kept exactly as printed. Fix them in `menu-data.js` if they are mistakes:

- Veg Manchurian is **249** in Chinese Starters but **279** on the food photo page.
- "Mashroom" in the Minari Chef Special Platter, and "Schezwan Tripple Rice".

## Files

- `index.html`: page layout, About, Offers, contact
- `menu-data.js`: all dishes, prices, phone numbers and links
- `app.js`: builds the menu, search, filter and jump bar (no need to edit)
- `styles.css`: colours, fonts and layout
- `assets/`: photos, icons and fonts taken from the PDF
