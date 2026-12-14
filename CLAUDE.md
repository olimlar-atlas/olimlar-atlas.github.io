# Olimlar Atlas — project rules

Olimlar Atlas is a public directory of scholars from Uzbekistan at universities
worldwide, served by GitHub Pages at https://olimlar-atlas.github.io/ from the
root of the `main` branch.

The site is three source files plus the data:

- `index.html`: the page's content and structure.
- `styles.css`: all styling, loaded by `index.html`.
- `app.js`: all behavior, loaded by `index.html`. Its settings (`FORM_URL`,
  `STATS_MIN_RECORDS`) are at the top.
- `scholars.json`: the data the page reads.
- Icons, all in fixed colors (#9b2335 petals, #1c1b1a ring and dots, #fbf9f7
  light areas), because CSS variables don't work in standalone files:
  - `favicon.svg`: the tab icon, a simplified rosette (thicker ring, broader
    petals, no small dots) so it stays legible at 16 pixels. Don't put the
    detailed rosette back here: it blurs at tab size.
  - `favicon-32.png` and `favicon.ico` (16 and 32 pixels): rendered from
    `favicon.svg`. Regenerate them whenever it changes; don't edit by hand.
  - `apple-touch-icon.png`: 180x180, the full header rosette on the light
    background. Regenerate it if the logo changes.
- `robots.txt` (allows all crawlers) and `sitemap.xml` (lists the home page):
  for search engines.

Keep this structure: no CSS or JavaScript inside `index.html`, and no other
source files. Do not redesign or restructure the site. Keep all three files
formatted with 2-space indentation, one CSS declaration per line and one HTML
element per line where practical, and keep the section comments in place. The
two rosette drawings in `index.html` are generated artwork: do not edit them by
hand.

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
- Every record needs at least one public source for the current position.
- Scope: scholars who hold a current academic position at a recognized
  university or research institution anywhere in the world, shown on a
  university or institute web page.
- Any listed scholar can ask to be removed. Removal is honored without requiring
  a reason.

## Record fields

- `country`: the institution's country, as its full English name
  (for example "United States"). Required.
- `region`: a state or province, optional (for example "WI").
- Optional fields: `other_names` (a list of other spellings or forms of the
  name), `sort_name` (the name to sort by, surname first, for example
  "Khoshimov, Bekhzod"; without it the directory sorts by the last word of
  `name`), `city`, `current_since`, `first_faculty_year`,
  `phd_institution`, `phd_country`, `phd_year`, `orcid`, `website`,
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
  the maintainer.
- `rank`: the scholar's title exactly as their university states it. Do not
  translate it or normalize it.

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
- When a discipline is added, check that its label still fits the directory's
  label column at desktop widths: the minimum width on `.list summary` in
  `styles.css` (currently 12rem, wide enough for "Mathematics and computing").
  If it doesn't fit, the columns stop lining up; raising that width needs the
  maintainer's approval too.

## File format

- Keep `scholars.json` in its readable format at all times: one field per line,
  2-space indentation, and every record's fields in this order: `id`, `name`,
  `other_names`, `sort_name`, `rank`, `department`, `institution`, `city`,
  `region`, `country`, `current_since`, `first_faculty_year`,
  `phd_institution`, `phd_country`, `phd_year`, `area`, `fields`, `orcid`,
  `website`, `previous_appointments`, `sources`, `verified`. Leave out fields
  that aren't known; never reorder or compact the file.

## Engineering rules

- Keep it simple: static files only. No server, no paid services, and no build
  step unless the maintainer agrees to one.
- Ask the maintainer before making design changes or adding dependencies.
- The page loads two outside resources: Google Fonts (the two typefaces) and
  GoatCounter (visitor counting, the script at the end of `index.html`). Do not
  add any other tracking or analytics without the maintainer's approval.

## Copyright

- The site and data are © 2026 Ulugbek Kamilov. All rights reserved.
- Do not add a license file or license terms without the maintainer's explicit
  approval.
