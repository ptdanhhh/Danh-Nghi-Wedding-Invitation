# Luxe Wedding Invitation — animated React template

A burgundy-and-gold digital wedding invitation with a wax-seal envelope opening,
built with React, Tailwind CSS and Framer Motion.

## Quick start

```bash
pnpm install
pnpm dev      # local preview at http://localhost:5173
pnpm dev --host
pnpm run build    # production files in /dist, ready for Netlify, Vercel or any static host
```

## Customising (one file)

Everything a couple would change lives in **`src/config/wedding.config.js`**:

| What                                          | Where in the config                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------ |
| Names and seal/crest initials                 | `couple`                                                                 |
| Wedding date (countdown + calendar)           | `date.iso`, `date.endIso` (include the UTC offset, e.g. `-08:00`)        |
| Printed date lines                            | `date.displayLong`, `date.displayYear`, `date.displayShort`, `date.city` |
| Envelope card text                            | `intro`                                                                  |
| Story, program, venue, gallery, registry copy | `story`, `events`, `venue`, `gallery`, `registry`                        |
| RSVP meals, guest limit, deadline             | `rsvp`                                                                   |
| Colours                                       | `theme.colors` (hex values; the whole site updates)                      |
| Fonts                                         | `theme.fonts` (family names + the Google Fonts URL)                      |
| Background music                              | `music.src` (put an .mp3 in `/public/music/`)                            |

### Photos

Drop images into `public/gallery/` and set `src: '/gallery/01.jpg'` for each item.
Tiles without a `src` show a styled placeholder.

### RSVP

With `rsvp.endpoint` empty the form runs in demo mode (validation + success animation, data logged to the console).
To collect responses, create a free form at formspree.io and paste its URL into `rsvp.endpoint`.
To use something else (Google Sheets, Supabase, Airtable), edit `src/utils/rsvp.js`.

### Map

Leave `venue.mapEmbedUrl` empty and a map is generated from the address.
For an exact pin, use Google Maps → Share → Embed a map, and paste the `src` URL.

### Music

Use a track you have the rights to. Browsers block autoplay, so the music starts when the guest taps the seal
(`music.startOnUnseal`). If the file is missing, the music button hides itself.

## Project structure

```
src/
  config/wedding.config.js   ← edit this
  App.jsx                    page assembly, music + scroll lock
  components/
    EnvelopeIntro.jsx        loader → seal crack → flaps → card reveal (timings in TIMELINE)
    WaxSeal.jsx              champagne wax seal + crack animation
    Hero.jsx  Countdown.jsx  OurStory.jsx  EventDetails.jsx  Venue.jsx
    Gallery.jsx  RSVPForm.jsx  GiftRegistry.jsx  QRSection.jsx  Footer.jsx
    MusicToggle.jsx  ScrollProgress.jsx  Reveal.jsx  SectionTitle.jsx
    ornaments/               Crest, Botanical (embossed grasses), corner flourishes, dividers, icons
  hooks/                     useCountdown, useBackgroundMusic
  utils/                     theme, calendar (.ics + Google), rsvp, botanical generators
```

## Accessibility

Respects "reduce motion" (the intro runs faster and without large movements), keyboard-operable seal,
form and lightbox, visible gold focus rings, and labelled controls.
