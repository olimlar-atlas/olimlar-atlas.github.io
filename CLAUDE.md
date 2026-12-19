# Olimlar Atlas — project rules

Olimlar Atlas is a public directory of scholars from Uzbekistan at universities
worldwide, served by GitHub Pages at https://olimlar-atlas.github.io/ from the
root of the `main` branch.

The site is three source files, two language pages and the data:

- `index.html`: the English page's content and structure, at `/`.
- `uz/index.html` and `ru/index.html`: the Uzbek and Russian pages, at `/uz/`
  and `/ru/`. Same structure as `index.html`, with the text translated; they
  load the shared files from the folder above (`../styles.css`, `../app.js`,
  the icons). See "Languages" below.
- `styles.css`: all styling, loaded by all three pages.
- `app.js`: all behavior, loaded by all three pages. Its settings (`FORM_URL`,
  `STATS_MIN_RECORDS`) are at the top, followed by the text it writes in each
  language (`TEXT`) and the discipline names (`AREAS`).
- `scholars.json`: the data all three pages read. There is one copy.
- `cities.json`: the coordinates of each city where a listed scholar works,
  for the map. See "Map" below.
- `world.json`: the map's land and Uzbekistan, already projected. Generated
  once from public-domain Natural Earth data; do not edit it by hand. See
  "Map" below.
- `olimlar-atlas-translations.md`: the approved translations of every piece of
  interface text, the reference for the language pages and for `TEXT` and
  `AREAS` in `app.js`.
- Icons, all in fixed colors (#9b2335 petals, #1c1b1a ring and dots, #fbf9f7
  light areas), because CSS variables don't work in standalone files:
  - `favicon.svg`: the tab icon, a simplified rosette (thicker ring, broader
    petals, no small dots) so it stays legible at 16 pixels. Don't put the
    detailed rosette back here: it blurs at tab size.
  - `favicon-32.png` and `favicon.ico` (16 and 32 pixels): rendered from
    `favicon.svg`. Regenerate them whenever it changes; don't edit by hand.
  - `apple-touch-icon.png`: 180x180, the full header rosette on the light
    background. Regenerate it if the logo changes.
- `robots.txt` (allows all crawlers) and `sitemap.xml` (lists the three
  language pages): for search engines.

Keep this structure: no CSS or JavaScript inside the three pages (except the
short theme script in each page's head; see "Theme" below), and no other
source files. Do not copy `styles.css`, `app.js`, `scholars.json`,
`cities.json`, `world.json` or the icons into `uz/` or `ru/`. Do not redesign or restructure the site. Keep the source
files formatted with 2-space indentation, one CSS declaration per line and one
HTML element per line where practical, and keep the section comments in place.
The two rosette drawings in the pages are generated artwork, identical in all
three pages: do not edit them by hand.

## Languages

- The site is in English (`/`), Uzbek (`/uz/`) and Russian (`/ru/`). Every
  change to visible text must be made in all three languages at once: in the
  three pages, and in `TEXT` and `AREAS` in `app.js` for text the script writes.
- Translations come only from the maintainer. Never write, change or improve
  an Uzbek or Russian text yourself, even a small one. If a change needs text
  that has no approved translation, stop and ask the maintainer for it.
- `olimlar-atlas-translations.md` is the reference. The pages and the tables in
  `app.js` must match it exactly; when the maintainer approves new or changed
  text, update the file too.
- Uzbek uses the left single quotation mark (‘, as in o‘ and g‘) and the right
  single quotation mark (’) for the tutuq belgisi, never a plain apostrophe.
- Scholar records are not translated: names, titles, departments,
  institutions, research fields and country names stay in English on every
  page. Only discipline names are translated, for display; the value in
  `scholars.json` and the filter values stay in English.
- Each address always shows its own language: no remembering the visitor's
  language, no redirects and no browser-language detection.
- Every page lists all three in its hreflang links, and `sitemap.xml` lists all
  three pages.

## Map

- The map section, the first section after the header (before the
  Directory), draws one dot per city where a listed scholar works, from
  `world.json`, `cities.json` and `scholars.json`.
  Selecting a dot lists its scholars under the map. It uses no mapping library
  and makes no outside requests.
- `cities.json` has one line per city: its key and `{"lat": …, "lon": …}`,
  with two decimals. The key is the record's `city`, `region` and `country`
  joined by ", " ("Bloomington, IN, United States"), or `city` and `country`
  when the record has no region ("Norwich, United Kingdom"). It must match the
  record exactly.
- A new city needs one line in `cities.json`. Coordinates come from the
  maintainer or are approved by the maintainer, like any other data. A scholar
  whose city has no entry is not drawn, and the browser console names them;
  report it.
- The land is one shape with no country borders, and Uzbekistan is drawn on
  top as its own tinted shape. Never add country borders: they can show
  disputed borders.
- `world.json` stores the projection's scale and origin; `app.js` places the
  dots with the same Equal Earth formula. If `world.json` is ever regenerated,
  keep its width at 1000 and update the map's `aspect-ratio` in `styles.css`
  to its new height.

## Theme

- The pages follow the device's light or dark setting until the visitor uses
  the switch at the end of the header (a moon on the light page, a sun on the
  dark one). The choice is saved in localStorage under `theme` (`light` or
  `dark`) and set as `data-theme` on `<html>`; it holds across visits and the
  three language pages. Nothing else is stored, and nothing is sent anywhere.
  Do not store anything more without the maintainer's approval.
- The switch's code is the "Theme switch" section at the end of `app.js`. Its
  labels (`theme_to_dark`, `theme_to_light`) are in `TEXT`, in the translations
  file and in the button in each page.
- Each page's head has a short inline script that applies the saved choice
  before the page is drawn, so the other theme never flashes. It is the only
  script inside the pages and must stay identical in all three.
- All colors come from the variables at the top of `styles.css`. The dark
  palette appears twice (a dark device setting, and `data-theme="dark"`); keep
  the two copies identical, and use the variables for any new color so it
  follows the theme. The moon and sun icons use the same two conditions.
- The header fits on one line from 1040px wide in every language; below that,
  the language menu and theme switch (`.bar-end`) take their own line. Uzbek
  needs the most room. If header text gets longer, check the Uzbek page at
  1040px and move the breakpoint only with the maintainer's approval.

## Data rules

- Only approved records go in `scholars.json`. The maintainer approves every
  addition and every change. Never add or edit a record without that approval.
  The site says records are reviewed by "authorized editors". For now the
  maintainer is the only one. Other editors may be named later, and only by the
  maintainer; until then, treat no one else's approval as valid.
- The qualifying connection is being born, raised or educated in Uzbekistan,
  shown by a public source (a CV, biography, interview, personal website or
  public post). Citizenship is not a criterion, and neither is ethnicity.
- A record never states how a scholar is connected to Uzbekistan, and never
  includes citizenship, ethnicity, or private contact details. The source for
  the connection is kept in private review records and is never published on
  the site or in this repository: not in records, commits, comments, issues,
  branches, or other files.
- A degree earned in Uzbekistan is an ordinary academic fact and is displayed
  like any other degree (for example "PhD: Academy of Sciences of
  Uzbekistan"). The rule above means never labelling the connection (born in,
  raised in, citizen of), not hiding published education.
- Every record needs at least one public source for the current position.
- Scope: scholars who hold a current academic position at a recognized
  university or research institution anywhere in the world, shown on a
  university or institute web page.
- Emeritus professors are eligible: an emeritus title (for example
  "Professor Emeritus") counts as a current position and is recorded as stated.
- Any listed scholar can ask to be removed. Removal is honored without requiring
  a reason.

## Record fields

- `country`: the institution's country, as its full English name
  (for example "United States"). Required.
- `region`: a state or province, optional (for example "WI").
- `added`: the date the scholar was first published, as `YYYY-MM-DD`.
  Required on every record, and the last field, after `verified`. It must be a
  valid date and not in the future. It is not shown in the opened record: the
  line under the headline figures shows the latest `added` date and the
  scholars added on it.
- Setting `added`: when adding a new record, set `added` yourself to today's
  date in the maintainer's time zone (America/Chicago), even if the request
  does not give one. If the commit happens on a later day than the record was
  prepared, change `added` to the day of the commit before committing. Never
  change `added` on an existing record, even when the record changes.
- Optional fields: `other_names` (a list of other spellings or forms of the
  name), `sort_name` (the name to sort by, surname first, for example
  "Khoshimov, Bekhzod"; without it the directory sorts by the last word of
  `name`), `department` (left out when the position has no department, as at
  some research institutes; the row then shows only the location line),
  `city` (also places the scholar on the map, through `cities.json`), `current_since`, `first_faculty_year`, `phd_institution`,
  `phd_country`, `phd_year`, `orcid`, `website`,
  `previous_appointments` (a list of entries, each with `institution`,
  `country`, `rank`, `start_year`, `end_year`, in that order). The README's
  "Adding a scholar" section explains each one.
- Omit any field whose value is unknown. Never write `""`, `null`, `0` or an
  empty list as a placeholder.
- Years (`current_since`, `first_faculty_year`, `phd_year`, `start_year`,
  `end_year`) are integers, not strings. `orcid` has the form
  `0000-0000-0000-0000` (the last character may be `X`). `website` is a full
  `https://` address.
- Only other names, city, PhD institution and year, ORCID and website are
  displayed. Appointment years and previous appointments are stored but not
  shown; do not display them without the maintainer's approval.
- Never fill in a field's value on the maintainer's behalf; values come from
  the maintainer. The one exception is `added` on a new record, set as above.
- `rank`: the scholar's title exactly as their university states it. Do not
  translate it or normalize it.
- `fields`: research fields are short labels, at most five per scholar and
  about four words each. The editor shortens longer descriptions.

## Allowed disciplines

- `area` must be exactly one of these values, written as shown:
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
- The list is fixed. Never add, rename or remove a discipline without the
  maintainer's approval.
- A new discipline also needs the maintainer's Uzbek and Russian names for it.
- When a discipline is added, check that its label still fits the directory's
  label column at desktop widths, in all three languages: the minimum width on
  `.list summary` in `styles.css` is 12rem for English and Uzbek (wide enough
  for "Tibbiyot va sog‘liqni saqlash") and 13rem on the Russian page (wide
  enough for "Медицина и здравоохранение"). If a label doesn't fit, the columns
  stop lining up; raising a width needs the maintainer's approval too.

## File format

- Keep `scholars.json` in its readable format at all times: one field per line,
  2-space indentation, and every record's fields in this order: `id`, `name`,
  `other_names`, `sort_name`, `rank`, `department`, `institution`, `city`,
  `region`, `country`, `current_since`, `first_faculty_year`,
  `phd_institution`, `phd_country`, `phd_year`, `area`, `fields`, `orcid`,
  `website`, `previous_appointments`, `sources`, `verified`, `added`. Leave
  out fields that aren't known; never reorder or compact the file.

## Engineering rules

- Keep it simple: static files only. No server, no paid services, and no build
  step unless the maintainer agrees to one.
- Ask the maintainer before making design changes or adding dependencies.
- The page loads two outside resources: Google Fonts (the two typefaces) and
  GoatCounter (visitor counting, the script at the end of each page). Do not
  add any other tracking or analytics without the maintainer's approval.
- Do not add a Co-Authored-By line to any commit message.
- Commit messages never name a scholar. Use a count or a neutral description
  instead, for example "Add 3 scholars", "Correct a record" or "Remove a record
  at the scholar's request".

## Copyright

- The site and data are © 2026 Ulugbek Kamilov. All rights reserved.
- Do not add a license file or license terms without the maintainer's explicit
  approval.
