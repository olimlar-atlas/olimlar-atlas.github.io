// Olimlar Atlas page script, loaded by index.html, uz/index.html and ru/index.html.
// Reads scholars.json, fills the figures and the last update under the intro,
// the map, the directory, filters and statistics, and wires up the Contribute
// button and the theme switch. The page's language comes from the lang
// attribute of its <html> element.

// ---------------------------------------------------------------------------
// Settings: the values you are most likely to change
// ---------------------------------------------------------------------------

// Address of the submission form behind the Contribute button.
// Leave it empty ("") to show a disabled "Submission form opens at launch" button.
const FORM_URL = "https://forms.gle/3HMA14cDnvfyL2P4A";

// The statistics bars stay hidden until the directory holds at least this many
// records. The note shown in their place uses this number automatically.
const STATS_MIN_RECORDS = 10;

// ---------------------------------------------------------------------------
// Languages: text this script writes, in English, Uzbek and Russian
// ---------------------------------------------------------------------------

// The translations come from olimlar-atlas-translations.md (the reference) and
// only from the maintainer; keys match that file. Change all three languages
// together. Scholar records themselves stay in English.
// count_all and the figure_ labels hold one form per plural category
// (Intl.PluralRules): English uses one and other, Uzbek one form for every
// number, Russian one, few and many.
// date is the form of a full date ({d} the day, {month} its name from months,
// {y} the year); dates are written from these, not by the browser's locale.
const TEXT = {
  en: {
    count_all: {one: "{n} scholar", other: "{n} scholars"},
    figure_scholars: {one: "scholar", other: "scholars"},
    figure_countries: {one: "country", other: "countries"},
    figure_institutions: {one: "institution", other: "institutions"},
    last_updated: "Last updated {date}",
    added: "Added:",
    added_more: "and {n} more",
    date: "{d} {month} {y}",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    no_matches: "No scholars match these filters. Clear a filter or try a shorter search.",
    load_error: "The scholar records could not be loaded. Check that scholars.json sits next to this page, then reload.",
    also: "Also:",
    research_fields: "Research fields",
    education: "Education",
    phd: "PhD:",
    links: "Links",
    website: "Website",
    position_sources: "Position sources",
    verified: "Verified {date}",
    statistics_note: "Statistics will appear once the directory holds at least {n} records.",
    form_button: "Submit or correct a record",
    count_filtered: "{m} of {n} scholars",
    map_show_in_directory: "Show in directory",
    map_close: "Close",
    theme_to_dark: "Switch to dark mode",
    theme_to_light: "Switch to light mode",
  },
  uz: {
    count_all: {other: "{n} nafar olim"},
    figure_scholars: {other: "olim"},
    figure_countries: {other: "mamlakat"},
    figure_institutions: {other: "muassasa"},
    last_updated: "Oxirgi yangilanish: {date}",
    added: "Qo‘shildi:",
    added_more: "va yana {n} nafar",
    date: "{y}-yil {d}-{month}",
    months: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
    no_matches: "Tanlangan filtrlarga mos olim topilmadi. Filtrlardan birini bekor qiling yoki qisqaroq so‘rov kiriting.",
    load_error: "Olimlar haqidagi ma’lumotlarni yuklab bo‘lmadi. Sahifani qayta yuklang.",
    also: "Shuningdek:",
    research_fields: "Tadqiqot yo‘nalishlari",
    education: "Ta’lim",
    phd: "PhD:",
    links: "Havolalar",
    website: "Veb-sayt",
    position_sources: "Lavozimni tasdiqlovchi manbalar",
    verified: "Tekshirilgan: {date}",
    statistics_note: "Katalogda kamida {n} nafar olimning profili bo‘lganda statistika e’lon qilinadi.",
    form_button: "Profil qo‘shish yoki yangilash",
    count_filtered: "{n} nafar olimdan {m} nafari",
    map_show_in_directory: "Katalogda ko‘rsatish",
    map_close: "Yopish",
    theme_to_dark: "Tungi rejimga o‘tish",
    theme_to_light: "Kunduzgi rejimga o‘tish",
  },
  ru: {
    count_all: {one: "{n} учёный", few: "{n} учёных", many: "{n} учёных"},
    figure_scholars: {one: "учёный", few: "учёных", many: "учёных"},
    figure_countries: {one: "страна", few: "страны", many: "стран"},
    figure_institutions: {one: "учреждение", few: "учреждения", many: "учреждений"},
    last_updated: "Последнее обновление: {date}",
    added: "Добавлено:",
    added_more: "и ещё {n}",
    date: "{d} {month} {y} г.",
    months: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    no_matches: "По выбранным фильтрам ничего не найдено. Снимите один из фильтров или сократите поисковый запрос.",
    load_error: "Не удалось загрузить профили учёных. Обновите страницу.",
    also: "Также:",
    research_fields: "Направления исследований",
    education: "Образование",
    phd: "PhD:",
    links: "Ссылки",
    website: "Сайт",
    position_sources: "Источники, подтверждающие должность",
    verified: "Проверено: {date}",
    statistics_note: "Статистика появится, когда в каталоге будет не менее {n} профилей.",
    form_button: "Добавить или обновить профиль",
    count_filtered: "{m} из {n} учёных",
    map_show_in_directory: "Показать в каталоге",
    map_close: "Закрыть",
    theme_to_dark: "Включить тёмную тему",
    theme_to_light: "Включить светлую тему",
  },
};

// Discipline names: scholars.json and the filters keep the English value; the
// page shows the name in its own language. Search matches all three.
const AREAS = {
  "Engineering": {uz: "Muhandislik fanlari", ru: "Инженерные науки"},
  "Mathematics and computing": {uz: "Matematika va informatika", ru: "Математика и информатика"},
  "Physical sciences": {uz: "Fizika va kimyo fanlari", ru: "Физические науки"},
  "Life sciences": {uz: "Hayot haqidagi fanlar", ru: "Науки о жизни"},
  "Medicine and health": {uz: "Tibbiyot va sog‘liqni saqlash", ru: "Медицина и здравоохранение"},
  "Social sciences": {uz: "Ijtimoiy fanlar", ru: "Социальные науки"},
  "Business and economics": {uz: "Biznes va iqtisodiyot", ru: "Бизнес и экономика"},
  "Humanities": {uz: "Gumanitar fanlar", ru: "Гуманитарные науки"},
  "Arts and design": {uz: "San’at va dizayn", ru: "Искусство и дизайн"},
  "Law and policy": {uz: "Huquq va siyosat", ru: "Право и политика"},
  "Education": {uz: "Ta’lim", ru: "Образование"},
};

// This page's language: "en", "uz" or "ru".
const LANG = TEXT[document.documentElement.lang] ? document.documentElement.lang : "en";
const T = TEXT[LANG];

// Addresses of the data files: next to this script, so the pages in uz/ and ru/
// load the same files. world.json holds the map's land and Uzbekistan;
// cities.json the coordinates of each city where a listed scholar works.
const DATA_URL = new URL("scholars.json", document.currentScript.src).href;
const WORLD_URL = new URL("world.json", document.currentScript.src).href;
const CITIES_URL = new URL("cities.json", document.currentScript.src).href;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// Returns the page element with the given id.
const $ = id => document.getElementById(id);

// Escapes text so it can be placed inside HTML safely.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}[c]));

// Fills {name} placeholders in a text from the tables above.
const fmt = (text, values) => text.replace(/\{(\w+)\}/g, (m, k) => values[k]);

// Picks the plural form a number needs in this page's language.
const plural = new Intl.PluralRules(LANG);
const form = (forms, n) => forms[plural.select(n)] || forms.other || forms.many;

// "{n} scholars" in this page's language.
const scholars = n => fmt(form(T.count_all, n), {n});

// A discipline's name in this page's language.
const areaName = a => LANG === "en" ? a : (AREAS[a] || {})[LANG] || a;

// Lowercases text and treats the apostrophe variants ' ’ ‘ ` ʻ ʼ as one
// character, so "o'zbek" matches "o‘zbek".
const norm = s => String(s ?? "").toLowerCase().replace(/['’‘`ʻʼ]/g, "'");

// All scholar records, sorted by surname once scholars.json has loaded.
let DATA = [];

// The cities chosen on the map (their cities.json keys), or null for none.
let CITY = null;

// The map once drawn: world.json, the places with scholars, and the dots.
let MAP = null;

// The dot whose scholars are listed under the map: SELECTED is the key of one
// of its places, so the list can find its dot again after a resize merges or
// splits dots; LISTED holds the keys of the places in the list now.
let SELECTED = null;
let LISTED = [];
const isSelected = d => d.places.some(p => p.key === SELECTED);

// Turns the Contribute button into a link to the form, opening in a new tab.
if (FORM_URL) {
  const a = $("submitLink");
  a.href = FORM_URL;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = T.form_button;
  a.removeAttribute("aria-disabled");
}

// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

// Counts records by the value of one field, largest count first, then
// alphabetically by the label shown (name gives the label for a value).
function tally(rows, key, name = v => v) {
  const m = new Map();
  rows.filter(r => r[key]).forEach(r => m.set(r[key], (m.get(r[key]) || 0) + 1));
  return [...m]
    .map(([value, n]) => ({label: name(value), n}))
    .sort((a, b) => b.n - a.n || a.label.localeCompare(b.label, LANG));
}

// Draws one statistics bar chart into the element with the given id.
// Each bar is that group's share of all records, so a full bar always means 100%;
// the count is followed by the share, rounded to a whole percent.
function bars(id, items, total) {
  const share = n => n / Math.max(1, total) * 100;
  $(id).innerHTML = items.map(i => `<div class="bar-row"><span>${esc(i.label)}</span><b>${i.n}<span class="pct"> · ${Math.round(share(i.n))}%</span></b><div class="track"><i style="width:${share(i.n).toFixed(1)}%"></i></div></div>`).join("");
}

// Adds options to a filter drop-down, sorted by the label shown. The value stays
// the English one from scholars.json; name gives the label for a value.
function fill(id, values, name = v => v) {
  const sorted = values.slice().sort((x, y) => name(x).localeCompare(name(y), LANG));
  $(id).insertAdjacentHTML("beforeend", sorted.map(v => `<option value="${esc(v)}">${esc(name(v))}</option>`).join(""));
}

// Builds the HTML for one scholar's row and its expandable details.
// Optional fields (department, other names, city, PhD, ORCID, website) appear only when the record has them.
// Without a department, the middle column shows only the location line.
// Appointment years and previous appointments are stored but not displayed yet.
function record(r) {
  // Keeps only http(s) links; anything else becomes a harmless "#".
  const safe = u => /^https?:\/\//i.test(u) ? u : "#";
  // An ORCID iD is four groups of four digits; the very last character may be X.
  // Anything else is not shown, rather than linked wrongly.
  const orcid = /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(r.orcid || "") ? r.orcid : "";
  const website = /^https?:\/\//i.test(r.website || "") ? r.website : "";
  const phd = [r.phd_institution, r.phd_year].filter(Boolean).join(", ");
  const others = (r.other_names || []).join(", ");
  // Each research field gets its own span (comma included) so a line breaks only
  // between fields; see .detail .field in styles.css.
  const fields = (r.fields || []).map((f, i, all) => `<span class="field">${esc(f)}${i < all.length - 1 ? "," : ""}</span>`).join(" ");
  // The city is left out of the location line when it is already a whole word in
  // the institution's name ("University of Wisconsin–Madison", "Madison").
  const cityWord = r.city ? new RegExp(`(?<!\\p{L})${r.city.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\p{L})`, "iu") : null;
  const city = cityWord && !cityWord.test(r.institution || "") ? r.city : "";
  // The location line: the institution, then the city, region and country, each
  // in its own span (comma included) so the line breaks only between them and a
  // place name stays whole; see .list .place in styles.css. The institution's
  // name can be long, so it wraps freely.
  const places = [city, r.region, r.country].filter(Boolean);
  const location = esc(r.institution) + (places.length ? ", " : "") +
    places.map((pl, i) => `<span class="place">${esc(pl)}${i < places.length - 1 ? "," : ""}</span>`).join(" ");
  const links = [
    orcid ? `<li>ORCID <a href="https://orcid.org/${esc(orcid)}" rel="noopener">${esc(orcid)}</a></li>` : "",
    website ? `<li>${esc(T.website)} <a href="${esc(website)}" rel="noopener">${esc(website.replace(/^https?:\/\//i, "").replace(/\/$/, ""))}</a></li>` : "",
  ].join("");
  return `<details><summary>
    <span><span class="name">${esc(r.name)}</span><br><span class="sub">${esc(r.rank)}</span></span>
    <span class="sub">${r.department ? `${esc(r.department)}<br>` : ""}${location}</span>
    <span class="pill">${esc(areaName(r.area))}</span></summary>
    <div class="detail">
      ${others ? `<div class="sub also">${esc(T.also)} ${esc(others)}</div>` : ""}
      <div><h3>${esc(T.research_fields)}</h3>${fields}</div>
      ${phd ? `<div><h3>${esc(T.education)}</h3>${esc(T.phd)} ${esc(phd)}</div>` : ""}
      ${links ? `<div><h3>${esc(T.links)}</h3><ul>${links}</ul></div>` : ""}
      <div><h3>${esc(T.position_sources)}</h3><ul>${(r.sources || []).map(s => `<li><a href="${esc(safe(s.url))}" rel="noopener">${esc(s.label)}</a></li>`).join("")}</ul><span class="sub">${esc(fmt(T.verified, {date: r.verified}))}</span></div>
    </div></details>`;
}

// Applies the search box and filters, then redraws the count and the scholar list.
// Search covers the English record text and the discipline name in all three languages.
function render() {
  const q = norm($("q").value.trim());
  const a = $("fArea").value;
  const c = $("fCountry").value;
  const rows = DATA.filter(r =>
    (!CITY || CITY.has(cityKey(r))) &&
    (!a || r.area === a) &&
    (!c || r.country === c) &&
    (!q || norm([r.name, ...(r.other_names || []), r.rank, r.department, r.institution, r.area, ...Object.values(AREAS[r.area] || {}), ...(r.fields || [])].join(" ")).includes(q)));
  $("count").textContent = rows.length === DATA.length
    ? scholars(DATA.length)
    : fmt(T.count_filtered, {m: rows.length, n: DATA.length});
  $("reset").hidden = !(q || a || c || CITY);
  // The city chosen on the map, shown above the list; selecting it removes it.
  const chip = $("cityChip");
  chip.hidden = !CITY;
  if (CITY) {
    const cities = [...CITY].map(k => k.split(", ")[0]).join(CITY_SEP);
    chip.innerHTML = `${esc(cities)} <span aria-hidden="true">×</span>`;
    chip.setAttribute("aria-label", `${cities}: ${$("reset").textContent.trim()}`);
  }
  $("list").innerHTML = rows.length
    ? rows.map(record).join("")
    : `<div class="empty">${esc(T.no_matches)}</div>`;
}

// ---------------------------------------------------------------------------
// Start-up
// ---------------------------------------------------------------------------

// Loads scholars.json, then fills the filters and statistics and draws the list.
// If the file cannot be loaded, shows an explanation in place of the list.
fetch(DATA_URL)
  .then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  })
  .then(d => {
    // Sorts by "sort_name" when a record has one, otherwise by the last word of the
    // name; records with the same key are then ordered by their full name.
    const sortKey = r => r.sort_name || r.name.trim().split(/\s+/).pop();
    DATA = d.slice().sort((x, y) => sortKey(x).localeCompare(sortKey(y)) || x.name.localeCompare(y.name));
    // Lists the distinct values of one field, sorted.
    const uniq = k => [...new Set(DATA.map(r => r[k]))].sort();
    fill("fArea", uniq("area"), areaName);
    fill("fCountry", uniq("country"));
    const few = DATA.length < STATS_MIN_RECORDS;
    $("statsNote").textContent = fmt(T.statistics_note, {n: STATS_MIN_RECORDS});
    $("statsNote").hidden = !few;
    $("statsGrid").hidden = few;
    bars("stArea", tally(DATA, "area", areaName), DATA.length);
    bars("stCountry", tally(DATA, "country"), DATA.length);
    figures();
    updates();
    render();
    loadMap();
  })
  .catch(() => {
    $("count").textContent = "";
    $("list").innerHTML = `<div class="empty">${esc(T.load_error)}</div>`;
    hideMap();
  });

// The figures under the intro: scholars, countries and institutions, counted
// from all records (the filters do not change them). Hidden until the data loads.
function figures() {
  const items = [
    [DATA.length, T.figure_scholars],
    [new Set(DATA.map(r => r.country)).size, T.figure_countries],
    [new Set(DATA.map(r => r.institution)).size, T.figure_institutions],
  ];
  $("figures").innerHTML = items.map(([n, forms]) => `<li><span class="num">${n}</span> <span class="label">${esc(form(forms, n))}</span></li>`).join("");
  $("figures").hidden = false;
}

// The most scholars named under the figures; the rest are counted ("and 2 more").
const UPDATES_NAMES = 3;

// A date from scholars.json ("2026-12-17") in this page's language, written
// from the month names in TEXT ("17 December 2026").
function longDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return fmt(T.date, {d, month: T.months[m - 1], y});
}

// The last update under the figures: the latest date a scholar was added (the
// "added" field), then the scholars added that day in the directory's order.
// Each name is a link to the scholar's record, and each sits in its own span
// (comma included) so it never splits across lines; see .updates in
// styles.css. Hidden until the data loads.
function updates() {
  const latest = DATA.map(r => r.added || "").reduce((a, b) => b > a ? b : a, "");
  if (!latest) return;
  const rows = DATA.filter(r => r.added === latest);
  const shown = rows.slice(0, UPDATES_NAMES);
  const names = shown.map((r, i) => `<span class="person"><a href="#directory" data-id="${esc(r.id)}">${esc(r.name)}</a>${i < shown.length - 1 ? "," : ""}</span>`).join(" ");
  const more = rows.length > shown.length ? ` ${esc(fmt(T.added_more, {n: rows.length - shown.length}))}` : "";
  $("updates").innerHTML =
    `<span class="updated">${esc(fmt(T.last_updated, {date: longDate(latest)}))}</span>` +
    `<span class="added">${esc(T.added)} ${names}${more}</span>`;
  $("updates").hidden = false;
}

// A name under the figures: like the map's "Show in directory", for one
// scholar. Clears the search box and all filters, then scrolls to the
// scholar's record and opens it.
function showScholar(id) {
  ["q", "fArea", "fCountry"].forEach(k => $(k).value = "");
  CITY = null;
  render();
  // With no search or filter the list shows every record, in the order of DATA.
  const row = $("list").querySelectorAll("details")[DATA.findIndex(r => r.id === id)];
  if (!row) return;
  row.open = true;
  row.scrollIntoView({block: "center"});
  row.querySelector("summary").focus({preventScroll: true});
}

$("updates").addEventListener("click", e => {
  const a = e.target.closest("a[data-id]");
  if (!a) return;
  e.preventDefault();
  showScholar(a.dataset.id);
});

// Redraws the list whenever the search box or a filter changes.
["q", "fArea", "fCountry"].forEach(id => $(id).addEventListener("input", render));

// Clears the search box and all filters, including a city chosen on the map.
$("reset").addEventListener("click", () => {
  ["q", "fArea", "fCountry"].forEach(id => $(id).value = "");
  CITY = null;
  render();
});

// Removes the city chosen on the map and returns to the search box.
$("cityChip").addEventListener("click", () => {
  CITY = null;
  render();
  $("q").focus({preventScroll: true});
});

// ---------------------------------------------------------------------------
// Map
// ---------------------------------------------------------------------------

// Between city names in the list's heading and the city chip: the dot stays
// with the name before it, so a line never starts with one.
const CITY_SEP = "\u00a0· ";

// A record's key in cities.json: "City, Region, Country", or "City, Country"
// when the record has no region. Empty when the record has no city.
const cityKey = r => r.city ? [r.city, r.region, r.country].filter(Boolean).join(", ") : "";

// Size of a dot, in screen pixels: its area grows with the number of scholars.
const DOT_RADIUS = n => 3.5 * Math.sqrt(n);

// The Equal Earth projection, with the scale and origin world.json was made
// with, so the dots land on the same map as the land. Returns map units.
function project(w, lon, lat) {
  const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2;
  const l = lon * Math.PI / 180, t = Math.asin(M * Math.sin(lat * Math.PI / 180));
  const t2 = t * t, t6 = t2 * t2 * t2;
  return {
    x: w.x + w.scale * l * Math.cos(t) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))),
    y: w.y - w.scale * t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2)),
  };
}

// Hides the map and its hint, when the data or the map files cannot be loaded.
function hideMap() {
  $("mapBox").hidden = true;
  $("mapHint").hidden = true;
}

// Loads world.json and cities.json and draws the land, then the dots. A record
// whose city has no entry in cities.json is not drawn; the console says which.
function loadMap() {
  Promise.all([WORLD_URL, CITIES_URL].map(u => fetch(u).then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  })))
    .then(([world, cities]) => {
      const places = {};
      for (const r of DATA) {
        const key = cityKey(r), c = cities[key];
        if (!c) {
          console.warn(`Not on the map: ${r.name}, no entry "${key}" in cities.json`);
          continue;
        }
        if (!places[key]) places[key] = {key, names: [], ...project(world, c.lon, c.lat)};
        places[key].names.push(r.name);
      }
      MAP = {world, places: Object.values(places), dots: [], width: 0};
      const svg = $("mapSvg");
      svg.setAttribute("viewBox", `0 0 ${world.width} ${world.height}`);
      svg.innerHTML = `<path class="land" d="${world.land}" aria-hidden="true"/><path class="uzbekistan" d="${world.uzbekistan}" aria-hidden="true"/><g id="mapDots"></g>`;
      drawDots();
      new ResizeObserver(drawDots).observe(svg);
    })
    .catch(hideMap);
}

// Draws the dots for the map's current width. Places whose dots would touch at
// this size are merged into one dot at their middle, sized by all their
// scholars, so close cities (such as New York and New Haven) stay readable.
function drawDots() {
  const svg = $("mapSvg");
  const width = svg.getBoundingClientRect().width;
  if (!MAP || !width || width === MAP.width) return;
  MAP.width = width;
  const k = width / MAP.world.width;   // screen pixels per map unit
  let dots = MAP.places.map(p => ({places: [p], n: p.names.length, x: p.x * k, y: p.y * k}));
  for (;;) {
    let pair = null;
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j];
      const room = Math.hypot(a.x - b.x, a.y - b.y) - DOT_RADIUS(a.n) - DOT_RADIUS(b.n) - 1;
      if (room < 0 && (!pair || room < pair.room)) pair = {a, b, room};
    }
    if (!pair) break;
    const {a, b} = pair, n = a.n + b.n;
    dots = dots.filter(d => d !== a && d !== b);
    dots.push({places: [...a.places, ...b.places], n, x: (a.x * a.n + b.x * b.n) / n, y: (a.y * a.n + b.y * b.n) / n});
  }
  // West to east, which is also the order for the Tab key.
  dots.sort((a, b) => a.x - b.x);
  MAP.dots = dots;
  $("mapDots").innerHTML = dots.map((d, i) => {
    const r = DOT_RADIUS(d.n);
    // Each dot answers to taps across at least 22 pixels around its middle,
    // short of half the distance to the nearest other dot.
    const near = Math.min(...dots.filter(o => o !== d).map(o => Math.hypot(o.x - d.x, o.y - d.y)));
    const hit = Math.max(r, Math.min(22, near / 2));
    const label = `${d.places.map(p => `${p.key}: ${p.names.join(", ")}`).join("; ")} (${scholars(d.n)})`;
    const on = isSelected(d);
    return `<g class="dot${on ? " selected" : ""}" tabindex="0" role="button" aria-label="${esc(label)}" aria-expanded="${on}" aria-controls="mapPanel" data-i="${i}">` +
      `<circle class="hit" cx="${(d.x / k).toFixed(1)}" cy="${(d.y / k).toFixed(1)}" r="${(hit / k).toFixed(2)}"/>` +
      `<circle class="spot" cx="${(d.x / k).toFixed(1)}" cy="${(d.y / k).toFixed(1)}" r="${(r / k).toFixed(2)}"/></g>`;
  }).join("");
  hideTip();
  // After a resize the selected places may have merged or split: the list
  // follows the dot that now holds them.
  if (SELECTED) {
    const i = MAP.dots.findIndex(isSelected);
    if (i < 0) closePanel(); else fillPanel(i);
  }
}

// Shows the tooltip for a dot: each city and its scholars, above the dot, or
// below it when there is no room above.
function showTip(i) {
  const d = MAP.dots[i], tip = $("mapTip"), box = $("mapBox").getBoundingClientRect();
  tip.innerHTML = d.places.map(p => `<div><b>${esc(p.key)}</b>${p.names.map(n => `<span>${esc(n)}</span>`).join("")}</div>`).join("");
  tip.hidden = false;
  const w = tip.offsetWidth, h = tip.offsetHeight, r = DOT_RADIUS(d.n);
  tip.style.left = `${Math.max(0, Math.min(box.width - w, d.x - w / 2))}px`;
  tip.style.top = `${d.y - r - 8 - h >= 0 ? d.y - r - 8 - h : d.y + r + 8}px`;
}

function hideTip() {
  $("mapTip").hidden = true;
}

// Writes the list under the map for dot i: its city or cities (west to east)
// and the number of scholars as a heading, then each scholar's name, title and institution in
// surname order (the order of DATA), and a link to the directory. The × closes
// it, as do Escape and selecting the dot again.
function fillPanel(i) {
  const d = MAP.dots[i], keys = d.places.map(p => p.key);
  const rows = DATA.filter(r => keys.includes(cityKey(r)));
  LISTED = keys;
  $("mapPanel").innerHTML =
    `<h3 id="mapPanelTitle">${esc(d.places.slice().sort((a, b) => a.x - b.x).map(p => p.key.split(", ")[0]).join(CITY_SEP))} <span class="map-count">${esc(scholars(rows.length))}</span></h3>` +
    `<button type="button" class="map-close" aria-label="${esc(T.map_close)}"><span aria-hidden="true">×</span></button>` +
    `<ul>${rows.map(r => `<li><span class="map-name">${esc(r.name)}</span><span class="map-sub">${esc(r.rank)}</span><span class="map-sub">${esc(r.institution)}</span></li>`).join("")}</ul>` +
    `<a class="map-more" href="#directory">${esc(T.map_show_in_directory)}</a>`;
  $("mapPanel").hidden = false;
  document.querySelectorAll("#mapDots .dot").forEach((g, j) => {
    g.classList.toggle("selected", j === i);
    g.setAttribute("aria-expanded", j === i);
  });
}

// Selecting a dot lists its scholars under the map, or hides the list when it
// is already showing that dot. The map does not move and the page does not
// scroll; focus goes to the list, so the keyboard and screen readers follow.
function pick(i, fromKeyboard) {
  hideTip();
  const d = MAP.dots[i];
  if (isSelected(d)) {
    closePanel();
    return;
  }
  SELECTED = d.places[0].key;
  fillPanel(i);
  $("mapPanel").focus({preventScroll: !fromKeyboard});
}

// Hides the list and clears the highlight; returns focus to the dot if asked.
function closePanel(refocus) {
  const i = MAP && SELECTED ? MAP.dots.findIndex(isSelected) : -1;
  SELECTED = null;
  LISTED = [];
  $("mapPanel").hidden = true;
  $("mapPanel").innerHTML = "";
  document.querySelectorAll("#mapDots .dot").forEach(g => {
    g.classList.remove("selected");
    g.setAttribute("aria-expanded", "false");
  });
  if (refocus && i >= 0) document.querySelectorAll("#mapDots .dot")[i].focus();
}

// "Show in directory": the directory, filtered to the listed cities, with the
// removable city chip above it.
function showInDirectory() {
  ["q", "fArea", "fCountry"].forEach(id => $(id).value = "");
  CITY = new Set(LISTED);
  render();
  $("directory").scrollIntoView();
  $("cityChip").focus({preventScroll: true});
}

// The dots answer to the mouse (tooltip on hover), the keyboard (tooltip on
// focus; Enter or Space selects) and touch (a tap selects).
const dotOf = e => e.target.closest && e.target.closest(".dot");
$("mapSvg").addEventListener("pointerover", e => { if (e.pointerType === "mouse" && dotOf(e)) showTip(+dotOf(e).dataset.i); });
$("mapSvg").addEventListener("pointerout", e => { if (dotOf(e)) hideTip(); });
$("mapSvg").addEventListener("focusin", e => { if (dotOf(e)) showTip(+dotOf(e).dataset.i); });
$("mapSvg").addEventListener("focusout", hideTip);
$("mapSvg").addEventListener("click", e => { if (dotOf(e)) pick(+dotOf(e).dataset.i, e.detail === 0); });
$("mapSvg").addEventListener("keydown", e => {
  if (dotOf(e) && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    pick(+dotOf(e).dataset.i, true);
  }
});
$("mapPanel").addEventListener("click", e => {
  if (e.target.closest(".map-close")) closePanel(true);
  if (e.target.closest(".map-more")) {
    e.preventDefault();
    showInDirectory();
  }
});
// Escape, on a dot or in the list, hides the list and returns to its dot.
$("map").addEventListener("keydown", e => {
  if (e.key === "Escape" && SELECTED) {
    e.preventDefault();
    closePanel(true);
  }
});

// ---------------------------------------------------------------------------
// Theme switch
// ---------------------------------------------------------------------------

// The page follows the device's light or dark setting until the visitor uses
// the switch in the header. Their choice is then saved in localStorage under
// "theme" ("light" or "dark"), shared by the three language pages, and the
// short script in each page's head applies it before the page is drawn. The
// choice is set as data-theme on <html>, which styles.css reads. Nothing else
// is stored, and nothing is sent anywhere.
const DARK_DEVICE = matchMedia("(prefers-color-scheme: dark)");

// The theme showing now: the visitor's choice, or else the device setting.
const currentTheme = () => document.documentElement.dataset.theme || (DARK_DEVICE.matches ? "dark" : "light");

// Names the switch after what it does next. styles.css shows the moon on the
// light page and the sun on the dark page.
function labelThemeSwitch() {
  const label = currentTheme() === "dark" ? T.theme_to_light : T.theme_to_dark;
  $("theme").setAttribute("aria-label", label);
  $("theme").title = label;
}

$("theme").addEventListener("click", () => {
  const theme = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  // Where storage is turned off, the switch still works for this page.
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
  labelThemeSwitch();
});

// A new device setting changes the label only while no choice is saved; a
// choice made on another open page of the site applies here at once.
DARK_DEVICE.addEventListener("change", labelThemeSwitch);
window.addEventListener("storage", e => {
  if (e.key !== "theme") return;
  if (e.newValue === "light" || e.newValue === "dark") document.documentElement.dataset.theme = e.newValue;
  else delete document.documentElement.dataset.theme;
  labelThemeSwitch();
});

labelThemeSwitch();
