// Note arithmetic. A "key" is a position within the octave, 0 (C) to 11 (B),
// so two spellings of the same piano key compare as equal.

const LETTERS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function keyOf(note) {
  const match = /^([A-G])([♯#♭b]?)$/.exec(note);
  if (!match) throw new Error(`"${note}" is not a note name`);
  const shift = { "♯": 1, "#": 1, "♭": -1, b: -1 }[match[2]] ?? 0;
  return (LETTERS[match[1]] + shift + 12) % 12;
}

function parseNotes(text) {
  return text.trim().split(/\s+/).map((name) => ({
    name: name.replace("#", "♯").replace(/(?<=.)b/, "♭"),
    key: keyOf(name),
  }));
}

function slug(name) {
  return name
    .toLowerCase()
    .replace(/[♯#]/g, "-sharp")
    .replace(/♭/g, "-flat")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Turn an entry from sets.js into the form the app works with. */
export function parseSet(entry) {
  return {
    ...entry,
    id: slug(entry.name),
    scale: parseNotes(entry.scale),
    left: parseNotes(entry.left),
    triads: Object.entries(entry.right).map(([name, notes]) => ({
      name,
      notes: parseNotes(notes),
    })),
  };
}

export function sharedNotes(triad, other) {
  return triad.notes.filter((n) => other.notes.some((o) => o.key === n.key));
}

const sameTriad = (a, b) =>
  a.notes.length === b.notes.length &&
  sharedNotes(a, b).length === a.notes.length;

/** Other sets with at least one triad in common, and which triads those are. */
export function neighborsOf(set, allSets) {
  return allSets
    .filter((other) => other.id !== set.id)
    .map((other) => ({
      set: other,
      shared: set.triads.filter((t) => other.triads.some((o) => sameTriad(t, o))),
    }))
    .filter(({ shared }) => shared.length > 0);
}
