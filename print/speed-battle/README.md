# Speed Battle QR card

Take-home card (4 per letter page) whose QR code opens
https://www.levelupgloucester.org/game-guides#speed-battle

- `speed-battle-qr-card-4-per-page.pdf`: print-ready card
- `speed-battle-qr.png`: the QR code on its own
- `make_speed_battle_card.py`: rebuilds the card HTML (borrows the page style from `make_cards.py`; needs `pip install qrcode`), then print it to PDF from Chrome

This folder is not part of the deployed site: `scripts/build-public.mjs` copies only pages, `assets/` and `images/`.
