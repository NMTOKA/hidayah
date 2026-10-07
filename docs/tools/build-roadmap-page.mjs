/**
 * Generates docs/tools/roadmap.html from docs/ROADMAP.md.
 *
 *   node docs/tools/build-roadmap-page.mjs
 *
 * The markdown stays the source of truth. Re-run this after editing it, then
 * republish the artifact from the same file path to keep its URL.
 *
 * Item ids are a hash of the item's own text, so ticking one item is not
 * disturbed by edits to any other. Editing an item's wording mints a new id
 * and loses that item's tick — deliberate: reworded work is not the same work.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const md = readFileSync(join(here, "..", "ROADMAP.md"), "utf8");

const SKIP = /^(Legend|Notes for whoever picks this up)/;

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Markdown inline -> HTML, on already-escaped text. */
const inline = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

const sections = [];
let section = null;
let item = null;

const flush = () => {
  if (item && section) {
    const text = item.lines.join(" ").replace(/\s+/g, " ").trim();
    section.items.push({
      id: createHash("sha1").update(text).digest("hex").slice(0, 10),
      status: item.status,
      blocker: /🔴/.test(text),
      money: /💰/.test(text),
      html: inline(text.replace(/🔴|💰/g, "").replace(/\s+/g, " ").trim()),
      notes: item.notes.map((n) => inline(n)),
    });
  }
  item = null;
};

for (const raw of md.split("\n")) {
  const head = raw.match(/^## (.+)$/);
  if (head) {
    flush();
    const title = head[1].replace(/\s*✅.*$/, "").trim();
    section = SKIP.test(title)
      ? null
      : { title, complete: /✅/.test(head[1]), items: [] };
    if (section) sections.push(section);
    continue;
  }
  if (!section) continue;

  const box = raw.match(/^- \[([ x~])\] (.*)$/);
  if (box) {
    flush();
    item = {
      status: box[1] === "x" ? "done" : box[1] === "~" ? "wip" : "todo",
      lines: [box[2]],
      notes: [],
    };
    continue;
  }
  if (item && /^ {6}\S/.test(raw)) { item.lines.push(raw.trim()); continue; }
  if (item && /^ {2}- /.test(raw)) { item.notes.push(raw.replace(/^ {2}- /, "")); continue; }
  if (item && raw.trim() === "") flush();
}
flush();

const data = sections.filter((s) => s.items.length);
const totals = data.flatMap((s) => s.items);
const stats = {
  total: totals.length,
  done: totals.filter((i) => i.status === "done").length,
  blockers: totals.filter((i) => i.blocker && i.status !== "done").length,
};

const html = `<title>Hidayah Launch Tracker</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Public+Sans:wght@400;500;600;700&display=swap">
<style>
  :root {
    --jade-900:#0A3B34; --jade-700:#0F5C52; --jade-500:#1A8574; --jade-100:#DCEDE8;
    --gold-800:#6B4C06; --gold-400:#D9A441; --gold-100:#FBF1DC;
    --ink-900:#14211E; --ink-600:#4A5A55;
    --ground:#FAF7F2; --surface:#FFFFFF; --line:#EDE6DA;
    --clay:#984424; --good:#1F6B4A;
    --display:'Fraunces','Source Serif 4',Georgia,serif;
    --body:'Public Sans',system-ui,-apple-system,sans-serif;
    color-scheme: light;
  }
  :root:not([data-theme="light"]) { @media (prefers-color-scheme: dark) {
    --jade-900:#DCEDE8; --jade-700:#7FC9B8; --jade-100:#123A34;
    --gold-800:#EBC46A; --gold-100:#2B2410;
    --ink-900:#ECF1EF; --ink-600:#A9B8B3;
    --ground:#0D1614; --surface:#151F1C; --line:#28352F;
    --clay:#E89273; --good:#6FBF93; color-scheme: dark;
  } }
  :root[data-theme="dark"] {
    --jade-900:#DCEDE8; --jade-700:#7FC9B8; --jade-100:#123A34;
    --gold-800:#EBC46A; --gold-100:#2B2410;
    --ink-900:#ECF1EF; --ink-600:#A9B8B3;
    --ground:#0D1614; --surface:#151F1C; --line:#28352F;
    --clay:#E89273; --good:#6FBF93; color-scheme: dark;
  }
  * { box-sizing: border-box; }
  body { background: var(--ground); color: var(--ink-900); font-family: var(--body);
         font-size: 17px; line-height: 1.55; margin: 0; padding: 0 20px 80px; }
  .wrap { max-width: 920px; margin: 0 auto; }
  header.top { padding: 38px 0 22px; }
  .eyebrow { font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase;
             color: var(--gold-800); margin: 0 0 10px; }
  h1 { font-family: var(--display); font-weight: 600; font-size: clamp(30px,4.5vw,44px);
       line-height: 1.1; margin: 0 0 10px; color: var(--jade-900); text-wrap: balance; }
  .sub { margin: 0; color: var(--ink-600); max-width: 60ch; }
  .summary { display: grid; grid-template-columns: repeat(auto-fit,minmax(150px,1fr)); gap: 14px; margin: 26px 0 0; }
  .tile { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 16px 18px; }
  .tile.alarm { border-color: var(--clay); }
  .tile .n { font-family: var(--display); font-size: 34px; font-weight: 600; line-height: 1;
             font-variant-numeric: tabular-nums; display: block; }
  .tile.alarm .n { color: var(--clay); }
  .tile .l { font-size: 13px; color: var(--ink-600); margin-top: 4px; display: block; }
  .bar { height: 8px; border-radius: 99px; background: var(--line); overflow: hidden; margin-top: 12px; }
  .bar > i { display: block; height: 100%; background: var(--jade-700); border-radius: 99px; }
  .controls { position: sticky; top: 0; z-index: 5; background: var(--ground);
              padding: 16px 0 12px; margin: 22px 0 0; border-bottom: 1px solid var(--line);
              display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .controls button { min-height: 40px; padding: 7px 14px; font: inherit; font-size: 14px; font-weight: 600;
                     background: var(--surface); color: var(--ink-900); border: 1px solid var(--line);
                     border-radius: 99px; cursor: pointer; }
  .controls button[aria-pressed="true"] { background: var(--jade-700); border-color: var(--jade-700); color: var(--ground); }
  :root[data-theme="dark"] .controls button[aria-pressed="true"],
  :root:not([data-theme="light"]) .controls button[aria-pressed="true"] { color: #0D1614; }
  button:focus-visible, input:focus-visible { outline: 3px solid var(--jade-500); outline-offset: 2px; }
  .state { margin-left: auto; font-size: 13px; color: var(--ink-600); }
  section.phase { margin-top: 30px; }
  .phead { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
  h2 { font-family: var(--display); font-weight: 600; font-size: 21px; margin: 0; color: var(--jade-900); }
  .count { font-size: 13px; color: var(--ink-600); font-variant-numeric: tabular-nums; }
  .pill { font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
          padding: 3px 9px; border-radius: 99px; white-space: nowrap; }
  .pill.done { background: var(--jade-100); color: var(--jade-900); }
  .pill.blocker { background: var(--clay); color: var(--ground); }
  .pill.money { background: var(--gold-100); color: var(--gold-800); }
  .pill.wip { background: var(--gold-100); color: var(--gold-800); }
  ul.items { list-style: none; margin: 0; padding: 0; background: var(--surface);
             border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
  ul.items li { display: grid; grid-template-columns: 26px 1fr; gap: 12px; padding: 13px 16px;
                border-bottom: 1px solid var(--line); align-items: start; }
  ul.items li:last-child { border-bottom: 0; }
  ul.items li[hidden] { display: none; }
  ul.items li.is-blocker { border-left: 3px solid var(--clay); padding-left: 13px; }
  input[type=checkbox] { width: 21px; height: 21px; margin: 2px 0 0; accent-color: var(--jade-700); cursor: pointer; }
  input[type=checkbox]:disabled { cursor: not-allowed; opacity: .5; }
  .txt { min-width: 0; }
  li.ticked .txt > .main { text-decoration: line-through; color: var(--ink-600); }
  .main { overflow-wrap: anywhere; }
  .tags { display: inline-flex; gap: 6px; margin-left: 8px; vertical-align: 1px; }
  .note { font-size: 14px; color: var(--ink-600); margin-top: 5px; }
  code { font-family: ui-monospace,SFMono-Regular,Menlo,monospace; font-size: .88em;
         background: var(--gold-100); color: var(--gold-800); padding: 1px 5px; border-radius: 4px; }
  a { color: var(--jade-700); }
  footer.foot { margin-top: 36px; padding-top: 18px; border-top: 1px solid var(--line);
                font-size: 14px; color: var(--ink-600); }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>

<div class="wrap">
  <header class="top">
    <p class="eyebrow">Hidayah Care Australia</p>
    <h1>What has to be true before launch</h1>
    <p class="sub">
      Attaching the domain is what makes the site public, so everything in the launch gate
      has to be true first. Tick items off as you go — everyone with the link sees the same
      state.
    </p>
    <div class="summary">
      <div class="tile"><span class="n" id="s-done">${stats.done}</span><span class="l">of ${stats.total} done</span>
        <div class="bar"><i id="s-bar" style="width:0%"></i></div></div>
      <div class="tile alarm"><span class="n" id="s-block">${stats.blockers}</span><span class="l">blocking launch</span></div>
      <div class="tile"><span class="n" id="s-left">${stats.total - stats.done}</span><span class="l">still open</span></div>
    </div>
  </header>

  <div class="controls" role="group" aria-label="Filter">
    <button type="button" data-f="all" aria-pressed="true">Everything</button>
    <button type="button" data-f="open" aria-pressed="false">Still open</button>
    <button type="button" data-f="blockers" aria-pressed="false">Blockers</button>
    <button type="button" data-f="money" aria-pressed="false">Costs money</button>
    <span class="state" id="state">Loading saved progress…</span>
  </div>

  <div id="list"></div>

  <footer class="foot">
    Generated from <code>docs/ROADMAP.md</code> in the Hidayah repo — that file stays the
    source of truth. To refresh: <code>node docs/tools/build-roadmap-page.mjs</code>, then
    republish. Ticks here are stored with the page, not written back to the repo.
  </footer>
</div>

<script>
const DATA = ${JSON.stringify(data)};
(function () {
  var list = document.getElementById('list');
  var state = {};      // id -> true/false, from the shared store
  var filter = 'all';
  var writable = true;

  DATA.forEach(function (sec, si) {
    var s = document.createElement('section');
    s.className = 'phase';
    var ul = '<ul class="items">' + sec.items.map(function (it) {
      var tags = (it.blocker ? '<span class="pill blocker">Blocks launch</span>' : '') +
                 (it.money ? '<span class="pill money">Costs money</span>' : '') +
                 (it.status === 'wip' ? '<span class="pill wip">In progress</span>' : '');
      return '<li data-id="' + it.id + '" data-blocker="' + (it.blocker ? 1 : 0) +
        '" data-money="' + (it.money ? 1 : 0) + '" class="' + (it.blocker ? 'is-blocker' : '') + '">' +
        '<input type="checkbox" id="c-' + it.id + '" aria-describedby="t-' + it.id + '">' +
        '<div class="txt"><label class="main" id="t-' + it.id + '" for="c-' + it.id + '">' + it.html +
        (tags ? '<span class="tags">' + tags + '</span>' : '') + '</label>' +
        it.notes.map(function (n) { return '<p class="note">' + n + '</p>'; }).join('') +
        '</div></li>';
    }).join('') + '</ul>';
    s.innerHTML = '<div class="phead"><h2>' + sec.title + '</h2>' +
      '<span class="count" id="pc-' + si + '"></span>' +
      (sec.complete ? '<span class="pill done">Complete</span>' : '') + '</div>' + ul;
    list.appendChild(s);
  });

  function isDone(it) { return it.id in state ? state[it.id] : it.status === 'done'; }

  function render() {
    var done = 0, blockers = 0, total = 0;
    DATA.forEach(function (sec, si) {
      var d = 0;
      sec.items.forEach(function (it) {
        var on = isDone(it);
        total++; if (on) done++;
        if (it.blocker && !on) blockers++;
        if (on) d++;
        var li = list.querySelector('[data-id="' + it.id + '"]');
        if (!li) return;
        var box = li.querySelector('input');
        if (box.checked !== on) box.checked = on;
        box.disabled = !writable;
        li.classList.toggle('ticked', on);
        var show = filter === 'all' ? true
          : filter === 'open' ? !on
          : filter === 'blockers' ? li.dataset.blocker === '1'
          : li.dataset.money === '1';
        li.hidden = !show;
      });
      var c = document.getElementById('pc-' + si);
      if (c) c.textContent = d + ' of ' + sec.items.length;
    });
    document.getElementById('s-done').textContent = done;
    document.getElementById('s-left').textContent = total - done;
    document.getElementById('s-block').textContent = blockers;
    document.getElementById('s-bar').style.width = (total ? Math.round(done / total * 100) : 0) + '%';
  }

  document.querySelectorAll('.controls [data-f]').forEach(function (b) {
    b.addEventListener('click', function () {
      filter = b.dataset.f;
      document.querySelectorAll('.controls [data-f]').forEach(function (x) {
        x.setAttribute('aria-pressed', String(x === b));
      });
      render();
    });
  });

  render();

  list.addEventListener('change', function (ev) {
    var box = ev.target;
    if (!box.matches('input[type=checkbox]')) return;
    var id = box.closest('li').dataset.id;
    var on = box.checked;
    state[id] = on;
    render();
    if (!dbRef) return;
    dbRef.collection('items').doc(id).set({ done: on, at: new Date().toISOString() })
      .catch(function (e) {
        state[id] = !on;
        if (e && e.code === 'invalid_argument') {
          writable = false;
          document.getElementById('state').textContent = 'Read-only — ask for edit access to tick items';
        } else {
          document.getElementById('state').textContent = 'That tick did not save — try again';
        }
        render();
      });
  });

  // The store is optional: without it the page is still a readable checklist
  // whose ticks just do not persist. Never block first paint on it, and never
  // let its absence stop the handler above from being registered.
  var dbRef = null;
  if (!window.claude || typeof claude.use !== 'function') {
    document.getElementById('state').textContent = 'Progress is not being saved here.';
    return;
  }
  claude.use('db').then(function (db) {
    if (!db) {
      document.getElementById('state').textContent = 'Progress is not being saved here.';
      return;
    }
    dbRef = db;
    db.collection('items').onSnapshot(function (snap) {
      var next = {};
      snap.docs.forEach(function (d) { next[d.id] = !!(d.data() || {}).done; });
      state = next;
      document.getElementById('state').textContent = 'Progress saved and shared';
      render();
    }, function (e) {
      document.getElementById('state').textContent =
        e.code === 'revoked' ? 'Progress is no longer being saved.' : 'Progress may not be saving.';
    });
  });

  claude.use('user').then(function (u) {
    if (!u) return;
    Promise.resolve(u.can('data.write')).then(function (ok) {
      if (ok === false) { writable = false;
        document.getElementById('state').textContent = 'Read-only — ask for edit access to tick items';
        render(); }
    }).catch(function () {});
  });

})();
</script>
`;

writeFileSync(join(here, "roadmap.html"), html);
console.log(
  `roadmap.html: ${data.length} phases, ${stats.total} items, ` +
  `${stats.done} done, ${stats.blockers} blockers`,
);
