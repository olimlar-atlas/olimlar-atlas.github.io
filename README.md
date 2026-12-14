# Olimlar Atlas

A public, source-backed directory of scholars from Uzbekistan at universities
worldwide. "Olimlar" is Uzbek for "scholars".

Site: https://olimlar-atlas.github.io/

It covers faculty at recognized universities and research institutions
worldwide: tenured or permanent, tenure-track, teaching, clinical, research and
emeritus.

## How it works

The site is a static page with no build step:

- `index.html`, `styles.css` and `app.js` are the page.
- `favicon.svg`, `favicon-32.png`, `favicon.ico` and `apple-touch-icon.png` are
  its icons.
- `scholars.json` is the data. The page loads it, and anyone can download it.

Each record lists a scholar's current position, with the rank title exactly
as their university states it, the institution's country and, where useful, a
state or province. It links to at least one public source for that position.
Records do not say how a scholar is connected to Uzbekistan, and they do not
include citizenship, ethnicity, or private contact details.

Olimlar Atlas is an independent initiative founded by Ulugbek Kamilov. All
records are reviewed by authorized editors before publication, according to the
inclusion and verification criteria published on the site. The project is not
affiliated with or funded by any university, government, or other organization.

## Editing the site

| File | What it holds | Edit it to change |
| --- | --- | --- |
| `index.html` | The page's text and structure, one commented block per section: header, directory, statistics, criteria, about, contribute, footer | Any wording on the page |
| `styles.css` | All styling, under the same section headings, with the color variables at the top | Colors, fonts, spacing and layout |
| `app.js` | All behavior: loading the data, search and filters, the records, the statistics and the Contribute button | How the page works |
| `scholars.json` | The scholar records | Who is listed (see below) |
| `favicon.svg`, `favicon-32.png`, `favicon.ico` | The browser tab icon: a simplified rosette that stays legible at 16 pixels. The PNG and ICO are rendered from the SVG | `favicon.svg`, then regenerate the other two |
| `robots.txt`, `sitemap.xml` | Instructions for search engines: all crawlers are allowed, and the sitemap lists the home page | Only if pages are added |
| `apple-touch-icon.png` | The phone home-screen icon: the full header rosette on the light background | Nothing by hand: regenerate it if the logo changes |

The settings you are most likely to change are at the top of `app.js`:

- `FORM_URL`: the address of the submission form behind the Contribute button.
- `STATS_MIN_RECORDS`: how many records the directory needs before the
  statistics appear (currently 10).
- `TRACKS`: the rank categories and the label shown for each.

The two rosette drawings in `index.html` are generated artwork. Do not edit
them by hand.

The page loads two outside resources: Google Fonts, for its two typefaces, and
GoatCounter, which counts visits without cookies and without identifying
visitors. Counts are at https://olimlar-atlas.goatcounter.com/ (login required). No other tracking or
analytics may be added without the maintainer's approval.

To preview changes, run `python3 -m http.server` in this folder and open
http://localhost:8000/. Opening `index.html` directly from disk usually won't
load the records, because most browsers block that.

## Adding a scholar

Copy this template into the list in `scholars.json`, separated from the
neighbouring record by a comma. Fill it in, and keep the fields in this order:

```json
  {
    "id": "",
    "name": "",
    "rank": "",
    "track": "",
    "department": "",
    "institution": "",
    "country": "",
    "region": "",
    "area": "",
    "fields": [
      ""
    ],
    "sources": [
      {
        "label": "",
        "url": ""
      }
    ],
    "verified": ""
  }
```

- `id`: a unique identifier, the name in lowercase with hyphens (for example
  `ulugbek-kamilov`).
- `name`: the scholar's name as it appears on their university profile.
- `rank`: the title exactly as their university states it.
- `track`: the rank category, one of the allowed values below.
- `department`: the department, school or unit.
- `institution`: the university or research institution.
- `country`: the institution's country, as its full English name (for example
  `United States`).
- `region`: a state or province (for example `WI`); optional, so delete the
  line if it isn't needed.
- `area`: the broad discipline, shown as the label on the record (for example
  `Engineering`).
- `fields`: one or more research fields.
- `sources`: at least one public page confirming the current position, each
  with a short `label` and its `url`.
- `verified`: the year and month the sources were last checked, as `YYYY-MM`.

Allowed values for `track`:

| Value | Shown on the site as |
| --- | --- |
| `tenured` | Tenured or permanent |
| `tenure-track` | Tenure-track |
| `teaching-clinical` | Teaching and clinical |
| `research` | Research |
| `emeritus` | Emeritus |

## Corrections and removal

Any listed scholar can ask for a correction or for removal. No reason is needed.

## Copyright

© 2026 Ulugbek Kamilov. All rights reserved. Terms for reuse may be published
later.
