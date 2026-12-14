# Olimlar Atlas — project rules

Olimlar Atlas is a public directory of scholars from Uzbekistan at universities
worldwide, served by GitHub Pages at https://olimlar-atlas.github.io/ from the
root of the `main` branch.

The site is two files: `index.html` (the page) and `scholars.json` (the data the
page reads). Do not redesign or restructure them.

## Data rules

- Only approved records go in `scholars.json`. The maintainer approves every
  addition and every change. Never add or edit a record without that approval.
- A record never states how a scholar is connected to Uzbekistan, and never
  includes citizenship, ethnicity, or private contact details. That evidence
  stays out of this repository entirely: not in records, commits, comments,
  issues, branches, or other files.
- Every record needs at least one public source for the current position.
- Scope: faculty at recognized universities and research institutions
  worldwide (tenured or permanent, tenure-track, teaching, clinical, research,
  emeritus).
- Any listed scholar can ask to be removed. Removal is honored without requiring
  a reason.

## Record fields

- `country`: the institution's country, as its full English name
  (for example "United States"). Required.
- `region`: a state or province, optional (for example "WI").
- `rank`: the scholar's title exactly as their university states it. Do not
  translate it or normalize it.
- `track`: one of five rank categories: `tenured` (displayed as "Tenured or
  permanent"), `tenure-track`, `teaching-clinical`, `research`, `emeritus`.

## File format

- Keep `scholars.json` in its readable format at all times: one field per line,
  2-space indentation, and every record's fields in this order: `id`, `name`,
  `rank`, `track`, `department`, `institution`, `country`, `region`, `area`,
  `fields`, `sources`, `verified`. Omit `region` when it isn't used; never
  reorder or compact the file.

## Engineering rules

- Keep it simple: static files only. No server, no paid services, and no build
  step unless the maintainer agrees to one.
- Ask the maintainer before making design changes or adding dependencies.

## Copyright

- The site and data are © 2026 Ulugbek Kamilov. All rights reserved.
- Do not add a license file or license terms without the maintainer's explicit
  approval.
