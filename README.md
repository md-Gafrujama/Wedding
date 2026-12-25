# Gafrujama & Sanjeeda — Wedding Invitation

Digital wedding invitation for **Gafrujama & Sanjeeda**.

- Wedding: Wednesday, 24 March 2027 · 7:00 PM
- Venue: Function Garden, Gumti, Mill Bahuari, Ramnagar, Bihar 845106
- Reception: Thursday, 25 March 2027 · 7:00 PM

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing the invitation

- Dates, times, venue and the RSVP number are in `app/details.js`. The RSVP button appears once `RSVP_WHATSAPP` is set.
- Personal links: add `?to=Name` to the URL, e.g. `/?to=Imran%20%26%20family`, and the envelope is addressed to them.
- Layered artwork is in `public/scene`; the original pictures are in `assets`.

## Deploy

Built with Next.js. Deploy on Vercel from this repo.

## Artwork credits

- Roses and petals: CC0 photographs (rawpixel, WordPress Photo Directory), cut out and arranged.
- Map: road data © OpenStreetMap contributors, ODbL.
- Quran text: quran.com (Uthmani), in `app/verses.js`; drawn as outlines in `public/scene/*.svg` with the Amiri Quran font (OFL).

## Music credit

Touching Moments Four — Melody by Kevin MacLeod (incompetech.com), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
