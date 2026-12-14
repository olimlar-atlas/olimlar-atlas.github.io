// Olimlar Atlas page script, loaded by index.html, uz/index.html and ru/index.html.
// Reads scholars.json, fills the figures under the intro, the directory, filters
// and statistics, and wires up the Contribute button. The page's language comes from the lang attribute of
// its <html> element.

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
const TEXT = {
  en: {
    count_all: {one: "{n} scholar", other: "{n} scholars"},
    figure_scholars: {one: "scholar", other: "scholars"},
    figure_countries: {one: "country", other: "countries"},
    figure_institutions: {one: "institution", other: "institutions"},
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
  },
  uz: {
    count_all: {other: "{n} nafar olim"},
    figure_scholars: {other: "olim"},
    figure_countries: {other: "mamlakat"},
    figure_institutions: {other: "muassasa"},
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
  },
  ru: {
    count_all: {one: "{n} учёный", few: "{n} учёных", many: "{n} учёных"},
    figure_scholars: {one: "учёный", few: "учёных", many: "учёных"},
    figure_countries: {one: "страна", few: "страны", many: "стран"},
    figure_institutions: {one: "учреждение", few: "учреждения", many: "учреждений"},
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

// Address of scholars.json: next to this script, so the pages in uz/ and ru/
// load the same file.
const DATA_URL = new URL("scholars.json", document.currentScript.src).href;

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
    (!a || r.area === a) &&
    (!c || r.country === c) &&
    (!q || norm([r.name, ...(r.other_names || []), r.rank, r.department, r.institution, r.area, ...Object.values(AREAS[r.area] || {}), ...(r.fields || [])].join(" ")).includes(q)));
  $("count").textContent = rows.length === DATA.length
    ? scholars(DATA.length)
    : fmt(T.count_filtered, {m: rows.length, n: DATA.length});
  $("reset").hidden = !(q || a || c);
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
    render();
  })
  .catch(() => {
    $("count").textContent = "";
    $("list").innerHTML = `<div class="empty">${esc(T.load_error)}</div>`;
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

// Redraws the list whenever the search box or a filter changes.
["q", "fArea", "fCountry"].forEach(id => $(id).addEventListener("input", render));

// Clears the search box and all filters.
$("reset").addEventListener("click", () => {
  ["q", "fArea", "fCountry"].forEach(id => $(id).value = "");
  render();
});
