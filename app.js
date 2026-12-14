// Olimlar Atlas page script, loaded by index.html.
// Reads scholars.json, fills the directory, filters and statistics, and wires up
// the Contribute button.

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

// All scholar records, sorted by surname once scholars.json has loaded.
let DATA = [];

// Turns the Contribute button into a link to the form, opening in a new tab.
if (FORM_URL) {
  const a = $("submitLink");
  a.href = FORM_URL;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "Submit or correct a record";
  a.removeAttribute("aria-disabled");
}

// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

// Counts records by the value of one field, largest count first, then alphabetically.
function tally(rows, key) {
  const m = new Map();
  rows.filter(r => r[key]).forEach(r => m.set(r[key], (m.get(r[key]) || 0) + 1));
  return [...m]
    .map(([label, n]) => ({label, n}))
    .sort((a, b) => b.n - a.n || a.label.localeCompare(b.label));
}

// Draws one statistics bar chart into the element with the given id.
// Each bar is that group's share of all records, so a full bar always means 100%;
// the count is followed by the share, rounded to a whole percent.
function bars(id, items, total) {
  const share = n => n / Math.max(1, total) * 100;
  $(id).innerHTML = items.map(i => `<div class="bar-row"><span>${esc(i.label)}</span><b>${i.n}<span class="pct"> · ${Math.round(share(i.n))}%</span></b><div class="track"><i style="width:${share(i.n).toFixed(1)}%"></i></div></div>`).join("");
}

// Adds options to a filter drop-down.
function fill(id, values) {
  $(id).insertAdjacentHTML("beforeend", values.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join(""));
}

// Builds the HTML for one scholar's row and its expandable details.
// Optional fields (other names, city, PhD, ORCID, website) appear only when the record has them.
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
  const links = [
    orcid ? `<li>ORCID <a href="https://orcid.org/${esc(orcid)}" rel="noopener">${esc(orcid)}</a></li>` : "",
    website ? `<li>Website <a href="${esc(website)}" rel="noopener">${esc(website.replace(/^https?:\/\//i, "").replace(/\/$/, ""))}</a></li>` : "",
  ].join("");
  return `<details><summary>
    <span><span class="name">${esc(r.name)}</span><br><span class="sub">${esc(r.rank)}</span></span>
    <span class="sub">${esc(r.department)}<br>${esc([r.institution, city, r.region, r.country].filter(Boolean).join(", "))}</span>
    <span class="pill">${esc(r.area)}</span></summary>
    <div class="detail">
      ${others ? `<div class="sub also">Also: ${esc(others)}</div>` : ""}
      <div><h3>Research fields</h3>${fields}</div>
      ${phd ? `<div><h3>Education</h3>PhD: ${esc(phd)}</div>` : ""}
      ${links ? `<div><h3>Links</h3><ul>${links}</ul></div>` : ""}
      <div><h3>Position sources</h3><ul>${(r.sources || []).map(s => `<li><a href="${esc(safe(s.url))}" rel="noopener">${esc(s.label)}</a></li>`).join("")}</ul><span class="sub">Verified ${esc(r.verified)}</span></div>
    </div></details>`;
}

// Applies the search box and filters, then redraws the count and the scholar list.
function render() {
  const q = $("q").value.trim().toLowerCase();
  const a = $("fArea").value;
  const c = $("fCountry").value;
  const rows = DATA.filter(r =>
    (!a || r.area === a) &&
    (!c || r.country === c) &&
    (!q || [r.name, ...(r.other_names || []), r.rank, r.department, r.institution, r.area, ...(r.fields || [])].join(" ").toLowerCase().includes(q)));
  $("count").textContent = rows.length === DATA.length
    ? `${DATA.length} ${DATA.length === 1 ? "scholar" : "scholars"}`
    : `${rows.length} of ${DATA.length} scholars`;
  $("reset").hidden = !(q || a || c);
  $("list").innerHTML = rows.length
    ? rows.map(record).join("")
    : `<div class="empty">No scholars match these filters. Clear a filter or try a shorter search.</div>`;
}

// ---------------------------------------------------------------------------
// Start-up
// ---------------------------------------------------------------------------

// Loads scholars.json, then fills the filters and statistics and draws the list.
// If the file cannot be loaded, shows an explanation in place of the list.
fetch("scholars.json")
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
    fill("fArea", uniq("area"));
    fill("fCountry", uniq("country"));
    const few = DATA.length < STATS_MIN_RECORDS;
    $("statsNote").textContent = `Statistics will appear once the directory holds at least ${STATS_MIN_RECORDS} records.`;
    $("statsNote").hidden = !few;
    $("statsGrid").hidden = few;
    bars("stArea", tally(DATA, "area"), DATA.length);
    bars("stCountry", tally(DATA, "country"), DATA.length);
    render();
  })
  .catch(() => {
    $("count").textContent = "";
    $("list").innerHTML = `<div class="empty">The scholar records could not be loaded. Check that scholars.json sits next to this page, then reload.</div>`;
  });

// Redraws the list whenever the search box or a filter changes.
["q", "fArea", "fCountry"].forEach(id => $(id).addEventListener("input", render));

// Clears the search box and all filters.
$("reset").addEventListener("click", () => {
  ["q", "fArea", "fCountry"].forEach(id => $(id).value = "");
  render();
});
