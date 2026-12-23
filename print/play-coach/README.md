# Play Coach QR cards

Take-home cards for the 12 Play Coaches. Each card's QR code opens that game's Play Coach page on levelupgloucester.org.

- `<game>-play-coach-card-4-per-page.pdf`: print-ready, 4 cards per letter page
- `all-12-games-one-card-each.pdf`: one card for every game
- `qr-codes/`: the QR codes on their own
- `games.json`: names, ages, "moments" and trademark lines for each card
- `make_cards.py`: rebuilds the card HTML from `games.json` (needs `pip install qrcode`), then print it to PDF from Chrome

This folder is not part of the deployed site: `scripts/build-public.mjs` copies only pages, `assets/` and `images/`.
