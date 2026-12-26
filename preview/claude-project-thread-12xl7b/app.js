// The ?v=5419c8b markers are replaced with the commit when publishing, so a phone
// never mixes files from two versions.
import { sets as entries } from "./sets.js?v=5419c8b";
import { neighborsOf, parseSet, sharedNotes } from "./music.js?v=5419c8b";
import { keepAwake } from "./wake.js?v=5419c8b";

const app = document.getElementById("app");
const sets = entries.map(parseSet);

// --- Small helpers ---------------------------------------------------------

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name.startsWith("on")) el.addEventListener(name.slice(2), value);
    else if (name === "style") el.style.cssText = value;
    else el.setAttribute(name, value);
  }
  el.append(...children);
  return el;
}

// Storage can be unavailable (private browsing); the app still works without it.
const store = {
  get(key) {
    try { return localStorage.getItem(`piano-noodle:${key}`); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(`piano-noodle:${key}`, value); } catch { /* not remembered */ }
  },
};

const statusOf = (set) => store.get(`status:${set.id}`) ?? set.status;

// --- Practice view ---------------------------------------------------------

// Position is measured in white keys from the left edge of the octave.
const OCTAVE = [
  { key: 0, at: 0 }, { key: 1, at: 1, black: true }, { key: 2, at: 1 },
  { key: 3, at: 2, black: true }, { key: 4, at: 2 }, { key: 5, at: 3 },
  { key: 6, at: 4, black: true }, { key: 7, at: 4 }, { key: 8, at: 5, black: true },
  { key: 9, at: 5 }, { key: 10, at: 6, black: true }, { key: 11, at: 6 },
];

/** One octave with the given notes marked. Returns the marked keys by number. */
function octave(hand, label, notes) {
  const marked = new Map();
  const keys = OCTAVE.map(({ key, at, black }) => {
    const note = notes.find((n) => n.key === key);
    const el = h("div", { class: `key ${black ? "black" : "white"}`, style: `--at:${at}` });
    if (note) {
      el.append(h("span", { class: "marker" }, note.name));
      el.classList.add("marked");
      marked.set(key, el);
    }
    return el;
  });
  const names = notes.map((n) => n.name).join(", ");
  const el = h("section", { class: `hand ${hand}` },
    h("h2", {}, label),
    h("div", { class: "keys", role: "img", "aria-label": `${label}: ${names}` }, ...keys));
  return { el, marked };
}

function practiceView(set) {
  const left = octave("left", "Left hand", set.left);
  const right = octave("right", "Right hand", set.triads.flatMap((t) => t.notes));
  let selected = null;

  const tiles = set.triads.map((triad) => {
    const chips = triad.notes.map((n) => h("span", { class: "chip" }, n.name));
    const shares = h("span", { class: "sr-only" });
    const el = h("button", { class: "triad", type: "button", onclick: () => {
      selected = selected === triad ? null : triad;
      update();
    } }, h("span", { class: "triad-name" }, triad.name), h("span", { class: "chips" }, ...chips), shares);
    return { triad, el, chips, shares };
  });

  // The left hand is deliberately untouched here: the hands are independent.
  function update() {
    right.el.classList.toggle("focused", selected !== null);
    for (const [key, el] of right.marked) {
      el.classList.toggle("lit", selected?.notes.some((n) => n.key === key) ?? false);
    }
    for (const { triad, el, chips, shares } of tiles) {
      const isSelected = triad === selected;
      const shared = selected && !isSelected ? sharedNotes(triad, selected) : [];
      el.setAttribute("aria-pressed", isSelected);
      el.classList.toggle("comparing", selected !== null && !isSelected);
      chips.forEach((chip, i) => chip.classList.toggle("shared", shared.includes(triad.notes[i])));
      shares.textContent = selected && !isSelected
        ? `shares ${shared.map((n) => n.name).join(", ") || "no notes"} with ${selected.name}`
        : "";
    }
  }
  update();

  const awakeHint = h("p", { class: "awake-hint", hidden: "" });
  const view = h("div", { class: "practice" },
    h("header", {},
      h("a", { class: "to-sets", href: "#sets" }, "Sets"),
      h("h1", {}, set.name),
      h("p", { class: "character" }, set.character),
      awakeHint),
    h("div", { class: "keyboard" }, left.el, right.el),
    h("div", { class: "triads" }, ...tiles.map((t) => t.el)));
  const stopKeepingAwake = keepAwake((state) => {
    awakeHint.hidden = state === "awake";
    awakeHint.textContent = state === "refused" ? "Screen may turn off" : "Tap to keep the screen on";
  });
  return { view, title: set.name, leave: stopKeepingAwake };
}

// --- Set library -----------------------------------------------------------

function setCard(set) {
  const status = h("button", { class: "status", type: "button", onclick: () => {
    store.set(`status:${set.id}`, statusOf(set) === "favorite" ? "trying" : "favorite");
    showStatus();
  } });
  function showStatus() {
    const favorite = statusOf(set) === "favorite";
    status.textContent = favorite ? "★ Favorite" : "☆ Trying";
    status.classList.toggle("favorite", favorite);
    status.setAttribute("aria-label",
      `${set.name} is marked ${favorite ? "favorite" : "trying"}. Change to ${favorite ? "trying" : "favorite"}.`);
  }
  showStatus();

  const neighbors = neighborsOf(set, sets).map(({ set: other, shared }) =>
    h("li", {}, h("b", {}, other.name), ` shares ${shared.map((t) => t.name).join(", ")}`));

  return h("article", { class: "card" },
    h("a", { class: "open", href: `#${set.id}` },
      h("h2", {}, set.name),
      h("p", {}, set.character),
      h("p", { class: "scale" }, set.scale.map((n) => n.name).join(" "))),
    status,
    h("div", { class: "neighbors" },
      h("h3", {}, "Neighbors"),
      neighbors.length ? h("ul", {}, ...neighbors) : h("p", {}, "None yet")));
}

function libraryView() {
  return {
    view: h("div", { class: "library" }, h("h1", {}, "Sets"), h("div", { class: "cards" }, ...sets.map(setCard))),
    title: "Sets",
  };
}

// --- Navigation ------------------------------------------------------------

let current = null;

function show() {
  current?.leave?.();
  const id = location.hash.slice(1);
  if (id === "sets") {
    current = libraryView();
  } else {
    const find = (wanted) => sets.find((s) => s.id === wanted);
    const set = find(id) ?? find(store.get("last-set")) ?? sets[0];
    store.set("last-set", set.id);
    current = practiceView(set);
  }
  document.title = `${current.title} · Piano Noodle`;
  app.replaceChildren(current.view);
  scrollTo(0, 0);
}

addEventListener("hashchange", show);
show();
