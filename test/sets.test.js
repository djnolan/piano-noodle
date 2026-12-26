import test from "node:test";
import assert from "node:assert/strict";
import { sets as entries } from "../site/sets.js";
import { keyOf, neighborsOf, parseSet, sharedNotes } from "../site/music.js";

const sets = entries.map(parseSet);
const byName = (name) => sets.find((s) => s.name === name);

test("spellings of the same piano key are equal", () => {
  assert.equal(keyOf("B♯"), keyOf("C"));
  assert.equal(keyOf("E♯"), keyOf("F"));
  assert.equal(keyOf("C♭"), keyOf("B"));
  assert.equal(keyOf("Bb"), keyOf("A#"));
  assert.throws(() => keyOf("H"));
});

test("every set is well formed", () => {
  assert.equal(new Set(sets.map((s) => s.id)).size, sets.length, "set names must be unique");
  for (const set of sets) {
    assert.ok(["favorite", "trying"].includes(set.status), `${set.name}: status`);
    assert.ok(set.character, `${set.name}: character`);
    const scale = set.scale.map((n) => n.name);
    for (const { name, notes } of [{ name: "left hand", notes: set.left }, ...set.triads]) {
      for (const note of notes) {
        assert.ok(scale.includes(note.name), `${set.name}, ${name}: ${note.name} is not in the scale`);
      }
    }
    for (const { name, notes } of set.triads) {
      const [root, third, fifth] = notes.map((n) => n.key);
      const shape = [(third - root + 12) % 12, (fifth - root + 12) % 12];
      const expected = { major: [4, 7], minor: [3, 7] }[name.split(" ")[1]];
      assert.equal(notes.length, 3, `${set.name}, ${name}: needs three notes`);
      assert.equal(keyOf(name.split(" ")[0]), root, `${set.name}, ${name}: starts on its root`);
      if (expected) assert.deepEqual(shape, expected, `${set.name}, ${name}: wrong notes`);
    }
  }
});

test("the starting sets form the chain in the spec", () => {
  const chain = ["G major / E minor", "E Dorian", "E major / C♯ minor", "E Lydian", "F♯ Lydian"];
  const starting = chain.map(byName);
  starting.forEach((set, i) => {
    const expected = [chain[i - 1], chain[i + 1]].filter(Boolean).sort();
    assert.deepEqual(neighborsOf(set, starting).map((n) => n.set.name).sort(), expected);
  });
});

test("neighbors and shared notes ignore spelling", () => {
  const make = (name, right) =>
    parseSet({ name, scale: "C", left: "C", right });
  const a = make("a", { "G♯ major": "G♯ C D♯" });
  const b = make("b", { "A♭ major": "A♭ B♯ E♭" });
  assert.equal(neighborsOf(a, [a, b])[0].shared[0].name, "G♯ major");
  assert.deepEqual(sharedNotes(a.triads[0], b.triads[0]).map((n) => n.name), ["G♯", "C", "D♯"]);
});
