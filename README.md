# Olimlar Atlas

An open, source-backed directory of scholars from Uzbekistan at universities
worldwide. "Olimlar" is Uzbek for "scholars".

Site: https://olimlar-atlas.github.io/

It covers faculty at recognized universities and research institutions
worldwide: tenured or permanent, tenure-track, teaching, clinical, research and
emeritus.

## How it works

The site is a static page with no build step:

- `index.html` is the page.
- `scholars.json` is the data. The page loads it, and anyone can download it.

Each record lists a scholar's current position, with the rank title exactly
as their university states it, the institution's country and, where useful, a
state or province. It links to at least one public source for that position.
An administrator reviews every record before it is published. Records do not
say how a scholar is connected to Uzbekistan, and they do not include
citizenship, ethnicity, or private contact details.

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
