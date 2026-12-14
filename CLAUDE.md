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
- Scope for now: faculty at accredited US universities (tenured, tenure-track,
  teaching, clinical, research, emeritus).
- Any listed scholar can ask to be removed. Removal is honored without requiring
  a reason.

## Engineering rules

- Keep it simple: static files only. No server, no paid services, and no build
  step unless the maintainer agrees to one.
- Ask the maintainer before making design changes or adding dependencies.
