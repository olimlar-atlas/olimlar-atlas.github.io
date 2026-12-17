# Olimlar Atlas

A public, source-backed directory of scholars from Uzbekistan at universities
worldwide. "Olimlar" is Uzbek for "scholars".

Site: https://olimlar-atlas.github.io/ (English),
https://olimlar-atlas.github.io/uz/ (Uzbek) and
https://olimlar-atlas.github.io/ru/ (Russian).

It lists scholars who hold an academic position at a recognized university or
research institution anywhere in the world and who were born, raised or
educated in Uzbekistan, shown by a public source such as a CV, biography,
interview, personal website or public post.

## How it works

The site is three static pages, one per language, with no build step:

- `index.html` (English), `uz/index.html` (Uzbek) and `ru/index.html`
  (Russian) are the pages. All three share `styles.css` and `app.js`.
- `favicon.svg`, `favicon-32.png`, `favicon.ico` and `apple-touch-icon.png` are
  their icons.
- `scholars.json` is the data. All three pages load it, and anyone can
  download it.
- `cities.json` and `world.json` draw the map: the coordinates of each city
  where a listed scholar works, and the land and Uzbekistan. See "The map".

Each record lists a scholar's current position, with the rank title exactly
as their university states it, the institution's country and, where useful, a
state or province. It links to at least one public source for that position.
Records do not say how a scholar is connected to Uzbekistan, and they do not
include citizenship, ethnicity, or private contact details. The public source
for the connection is kept in private review records and is never published
on the site or in this repository. Citizenship is not a criterion, and the
Atlas is about a connection to the country, not ethnicity.

Olimlar Atlas is an independent initiative founded by Ulugbek Kamilov. All
records are reviewed by authorized editors before publication, according to the
inclusion and verification criteria published on the site. The project is not
affiliated with or funded by any university, government, or other organization.

## Editing the site

| File | What it holds | Edit it to change |
| --- | --- | --- |
| `index.html` | The English page's text and structure, one commented block per section: header, map, directory, statistics, criteria, about, contribute, footer | Any wording on the page, together with the two other languages |
| `uz/index.html`, `ru/index.html` | The Uzbek and Russian pages: the same structure as `index.html`, with the approved translations | The same wording, in that language |
| `olimlar-atlas-translations.md` | Every approved translation of the interface text, in English, Uzbek and Russian | The reference for all three languages (see "Languages") |
| `styles.css` | All styling, under the same section headings, with the light and dark color variables at the top | Colors, fonts, spacing and layout |
| `app.js` | All behavior: loading the data, the figures and the last update under the intro, the map, search and filters, the records, the statistics, the Contribute button and the theme switch, plus the text it writes in each language | How the page works |
| `scholars.json` | The scholar records | Who is listed (see below) |
| `cities.json` | The coordinates of each city where a listed scholar works | A line for each new city (see "The map") |
| `world.json` | The map's land, as one shape with no country borders, and Uzbekistan, already projected | Nothing by hand (see "The map") |
| `favicon.svg`, `favicon-32.png`, `favicon.ico` | The browser tab icon: a simplified rosette that stays legible at 16 pixels. The PNG and ICO are rendered from the SVG | `favicon.svg`, then regenerate the other two |
| `robots.txt`, `sitemap.xml` | Instructions for search engines: all crawlers are allowed, and the sitemap lists the three language pages | Only if pages are added |
| `apple-touch-icon.png` | The phone home-screen icon: the full header rosette on the light background | Nothing by hand: regenerate it if the logo changes |

The settings you are most likely to change are at the top of `app.js`:

- `FORM_URL`: the address of the submission form behind the Contribute button.
- `STATS_MIN_RECORDS`: how many records the directory needs before the
  statistics appear (currently 10).

The two rosette drawings in the pages are generated artwork, identical in all
three. Do not edit them by hand.

The page loads two outside resources: Google Fonts, for its two typefaces, and
GoatCounter, which counts visits without cookies and without identifying
visitors. Counts are at https://olimlar-atlas.goatcounter.com/ (login required). No other tracking or
analytics may be added without the maintainer's approval.

## Light and dark

The pages follow the device's light or dark setting. The round button at the
end of the header (a moon on the light page, a sun on the dark one) switches
between them, and the browser keeps that choice in its local storage under
`theme`, so it holds on the next visit and on all three language pages. That
choice is the only thing the site's own code stores in the browser, and it is
never sent anywhere. Where storage is turned off, the switch still works on the page.

- The colors are the variables at the top of `styles.css`. The dark palette is
  there twice, once for a dark device setting and once for a dark choice made
  with the switch; the two copies must stay identical. Use the variables for
  any new color, so it follows the theme.
- A short script in the head of each page applies the saved choice before the
  page is drawn, so it never flashes the other theme. It is the only script
  inside the pages, and it is identical in all three. The switch itself is in
  the "Theme switch" section at the end of `app.js`.
- The header holds the logo, section menu, language menu and switch on one
  line from 1040 pixels wide. Below that, the language menu and switch move to
  a line of their own.

To preview changes, run `python3 -m http.server` in this folder and open
http://localhost:8000/ (and /uz/ and /ru/). Opening `index.html` directly from
disk usually won't load the records, because most browsers block that.

## Languages

The site is in English, Uzbek and Russian. Each page has a language menu in its
header that opens the top of the page in another language. Each
address always shows its own language: the site does not remember the
visitor's language, redirect, or follow the browser's language.

- **Every change to visible text is made in all three languages**: in the three
  pages, and, for text the script writes (counts, the labels of the figures
  under the intro, the last update under them, messages, record labels, the statistics note, the theme
  switch's label), in the `TEXT`
  table at the top of `app.js`.
- **Translations come only from the maintainer.** `olimlar-atlas-translations.md`
  is the reference: the pages and `app.js` match it exactly, and it is updated
  whenever approved text changes.
- Uzbek is written in Latin script with the left single quotation mark (‘, as
  in o‘ and g‘) and the right single quotation mark (’) for the tutuq belgisi,
  not a plain apostrophe.
- Scholar records are not translated: names, titles, departments,
  institutions, research fields and country names stay in English. A note on
  the Uzbek and Russian pages says so.
- Discipline names are translated for display (labels, the filter, the
  statistics) through the `AREAS` table in `app.js`; the value in
  `scholars.json` stays in English.
- Search, on every page, also matches discipline names in all three languages,
  and treats the apostrophe variants ' ’ ‘ ` ʻ ʼ as the same character.
- Counts use the plural rules of each language: "1 учёный", "2 учёных",
  "21 учёный" in Russian; one form, "nafar olim", for every number in Uzbek.

## Adding a scholar

Copy this template into the list in `scholars.json`, separated from the
neighbouring record by a comma, and keep the fields in this order. Fill in what
you know, then **delete every line you leave unfilled**: an unknown field is
left out, never written as `""`, `0` or `null`. Years are plain numbers without
quotes. If the scholar works in a city that is not yet on the map, also add a
line to `cities.json` (see "Adding a city").

```json
  {
    "id": "",
    "name": "",
    "other_names": [
      ""
    ],
    "sort_name": "",
    "rank": "",
    "department": "",
    "institution": "",
    "city": "",
    "region": "",
    "country": "",
    "current_since": 0,
    "first_faculty_year": 0,
    "phd_institution": "",
    "phd_country": "",
    "phd_year": 0,
    "area": "",
    "fields": [
      ""
    ],
    "orcid": "",
    "website": "",
    "previous_appointments": [
      {
        "institution": "",
        "country": "",
        "rank": "",
        "start_year": 0,
        "end_year": 0
      }
    ],
    "sources": [
      {
        "label": "",
        "url": ""
      }
    ],
    "verified": "",
    "added": ""
  }
```

Required fields:

- `id`: a unique identifier, the name in lowercase with hyphens (for example
  `ulugbek-kamilov`).
- `name`: the scholar's name as it appears on their university profile.
- `rank`: the title exactly as their university states it.
- `institution`: the university or research institution.
- `country`: the institution's country, as its full English name (for example
  `United States`).
- `area`: the broad discipline, shown as the label on the record. It must be
  one of the allowed disciplines below (for example `Engineering`).
- `fields`: one or more research fields, at most five. Each is a short label
  of about four words; the editor shortens longer descriptions.
- `sources`: at least one public page confirming the current position, each
  with a short `label` and its `url`.
- `verified`: the year and month the sources were last checked, as `YYYY-MM`.
- `added`: the date the scholar was first published, as `YYYY-MM-DD` (for
  example `2026-12-17`), always the last field. Set it once, when the record
  is first added, and never change it afterwards, even when the record is
  updated. It must be a real date and not in the future. It is not shown in
  the opened record; the line under the figures at the top of the page shows
  the latest `added` date ("Last updated 17 December 2026") and names up to
  three scholars added on it, with a count of any others.

Optional fields (leave out any that are unknown):

- `other_names`: other spellings or forms of the scholar's name, as a list
  (for example `["Behzod Hoshimov"]`). Shown in the opened record as
  "Also: …", and matched by search.
- `sort_name`: the name to sort by, surname first (for example
  `Khoshimov, Bekhzod`). Not shown. Without it, the directory sorts by the
  last word of `name`, then by the full name, so add it only when that would
  put the scholar in the wrong place.
- `department`: the department, school or unit. Shown above the location line;
  leave it out when the position belongs to the institution as a whole (as at
  some research institutes), and the row shows only the location line.
- `city`: the city of the current institution. Shown in the location line,
  unless it is already a word in the institution's name (as in
  "University of Wisconsin–Madison"). Record it either way.
- `region`: a state or province (for example `WI`). Shown in the location line.
- `current_since`: the year the current appointment started (for example
  `2018`). Not shown on the site yet.
- `first_faculty_year`: the year of the scholar's first faculty appointment
  anywhere. Not shown yet.
- `phd_institution`, `phd_country`, `phd_year`: where, in which country and in
  which year the PhD was awarded. The institution and year are shown as
  "PhD: institution, year"; the country is not shown yet.
- `orcid`: the ORCID iD, as `0000-0000-0000-0000` (the last character may be
  `X`). Shown as a link to the ORCID profile; an iD in any other format is not
  shown.
- `website`: the scholar's personal academic website, a full address starting
  with `https://`. Shown as a link.
- `previous_appointments`: earlier positions, each with `institution`,
  `country`, `rank` (as that institution stated it), `start_year` and
  `end_year`. Not shown yet.

## The map

The map section, the first section after the header (above the directory),
shows one dot per city where a listed scholar works, sized by the number of
scholars there. Hovering over a dot or focusing it with the keyboard shows the
city and the scholars' names.
Selecting a dot (a click, a tap, or Enter or Space) lists its scholars under
the map, with their titles and institutions, and highlights the dot; selecting
it again, the ×, or Escape hides the list. "Show in directory" at the end of
the list shows those scholars in the directory, with the city above the list
and a × to remove it. Where dots would touch at the map's displayed size (New
York and New Haven, for example, or most of the eastern United States on a
phone), they merge into one dot listing every city in it.

### Adding a city

When a scholar works in a city that is not yet in `cities.json`, add one line
for it, in alphabetical order:

```json
  "Bloomington, IN, United States": {"lat": 39.17, "lon": -86.53},
```

- The key is the record's `city`, `region` and `country`, joined by ", ".
  Without a region it is just the city and the country:
  `"Norwich, United Kingdom"`. It must match the record exactly, accents
  included.
- `lat` and `lon` are the city centre's latitude and longitude, with two
  decimals: north and east are positive, south and west negative.
- Every line but the last ends with a comma.

A scholar whose city has no entry is not drawn on the map (the browser
console says which), but is still listed in the directory.

### Where the land comes from

`world.json` was prepared once from Natural Earth's 1:110m land and
admin-0 countries data, which is in the public domain
(https://www.naturalearthdata.com/). The land is a single shape with no
country borders, and Uzbekistan is a separate shape drawn on top, tinted.
Both are projected with the Equal Earth projection to a width of 1000,
Antarctica is left out, and the outlines are simplified and rounded to one
decimal. The file records the projection's scale and origin, which `app.js`
uses to place the dots, so the two always agree. Do not edit `world.json` by
hand.

## Allowed disciplines

The `area` field takes exactly one of these values, written as shown:

- Engineering
- Mathematics and computing
- Physical sciences
- Life sciences
- Medicine and health
- Social sciences
- Business and economics
- Humanities
- Arts and design
- Law and policy
- Education

The page shows each discipline's approved Uzbek and Russian name on those
pages (see "Languages").

The list is fixed. Adding a discipline needs the maintainer's approval, its
Uzbek and Russian names, and a check that its label still fits the directory's
label column at desktop widths in all three languages. That column's minimum
width is set on `.list summary` in `styles.css`: 12rem for English and Uzbek
(wide enough for "Tibbiyot va sog‘liqni saqlash") and 13rem on the Russian
page (wide enough for "Медицина и здравоохранение"). If a new label is wider,
raise that width so the columns stay lined up from row to row.

## Corrections and removal

Scholars are told when they are added. Any listed scholar can ask for a
correction or for removal at any time. No reason is needed.

## Copyright

© 2026 Ulugbek Kamilov. All rights reserved. Terms for reuse may be published
later.
