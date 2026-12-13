# Vijay Weds Pragathi — Wedding Invitation

A mobile-first, bilingual (English/Kannada) wedding invitation website for GitHub Pages. No software installation is required.

## Files
- `index.html` — invitation content and structure
- `style.css` — visual design and responsive layout
- `script.js` — opening interaction, language switch, RSVP handling
- `assets/` — decorative SVG artwork and favicon

## Confirmed event information included
- Couple: Vijay Kumar D R and Pragathi
- Engagement: 19 December 2026, 6:00 PM
- Morning ceremony: 20 December 2026, 9:45 AM, Anugraha Nilaya (Groom's Home)
- Wedding ceremony: 20 December 2026, 12:00 PM
- Venue: Shankar Reddy Kalyana Mantapa, Lingasugur, Raichur, Karnataka, India
- Vijay's parents: Renuka and Ramalingappa Devapur
- Pragathi's parents: Uma Devi and Yamanurappa Huligi

## Publish using GitHub Pages
1. Create a **public** repository named `vijay-weds-pragathi-wedding-invitation` (repository names cannot contain spaces).
2. Upload the contents of this package: `index.html`, `style.css`, `script.js`, and the `assets` folder. Upload the contents, not the ZIP file itself.
3. Commit directly to `main`.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/(root)`, then Save.
7. Wait for the green Pages deployment check. The URL will be:
   `https://YOUR-GITHUB-USERNAME.github.io/vijay-weds-pragathi-wedding-invitation/`

## Before sharing with guests
- Add the family's WhatsApp number to `CONFIG.hostWhatsApp` in `script.js`. Use digits only, including country code, e.g. `91XXXXXXXXXX`. RSVP currently opens WhatsApp; it does not store responses in a database.
- Confirm the displayed family names and event details with both families.
- Verify the Google Maps destination on a phone. The link is a Google Maps search for the venue, not a guaranteed pin.
- The page uses remote Google Fonts; if internet is unavailable, it falls back to Georgia/serif fonts.
- Couple portraits and a real invitation video have not been added in this clean starter version. The visual design uses original decorative SVG artwork so missing photo files cannot break the layout.
- Test on an actual phone before sharing. The page is responsive and designed mobile-first, but the browser's full-screen viewport and device rendering can vary.

## Editing in GitHub
Open a file → pencil icon → edit → Commit changes. For folder assets, use Add file → Upload files.
