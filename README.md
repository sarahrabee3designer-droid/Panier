# Panier Mini Market · Priorities follow-up

A simple, bilingual (English / العربية) page that shows how long each priority has taken, what's lined up next, and a delivery date for every box.

- `index.html` is the whole page. It works on phones and computers.
- `fonts/baskervville.ttf` is the PANIER serif (SIL Open Font License).
- `logo.png` is the PANIER primary logo.

## How it works

- The items come from `data.json`. Claude updates it when the priorities change.
- Anyone with the link can open the page on a phone, no account needed. The only thing they can change is the delivery date on each box.
- Delivery dates are saved in a Google Sheet through `apps-script.gs`. Its web app address goes in `SAVE_URL` near the top of the script in `index.html`.
