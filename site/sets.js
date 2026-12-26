// The sets. Edit this file by hand to add or change one.
//
// - Separate notes with spaces. Write sharps as ♯ or #, flats as ♭ or b.
// - Notes appear in the app spelled as they are here. Neighbors and shared
//   notes are worked out by piano key, so B♯ and C count as the same note.
// - status is where a set starts: "favorite" or "trying". Once it is changed on
//   the phone, the phone's choice wins.
// - Run `npm test` to check for typos. It also runs before every publish.

export const sets = [
  {
    name: "G major / E minor",
    status: "favorite",
    character: "Warm, earthy, slightly nostalgic",
    scale: "G A B C D E F♯",
    left: "G E D C A",
    right: {
      "G major": "G B D",
      "E minor": "E G B",
      "C major": "C E G",
      "D major": "D F♯ A",
      "A minor": "A C E",
    },
  },
  {
    name: "E major / C♯ minor",
    status: "favorite",
    character: "Bright, clean, slightly mysterious",
    scale: "E F♯ G♯ A B C♯ D♯",
    left: "E C♯ B A F♯",
    right: {
      "E major": "E G♯ B",
      "C♯ minor": "C♯ E G♯",
      "A major": "A C♯ E",
      "B major": "B D♯ F♯",
      "F♯ minor": "F♯ A C♯",
    },
  },
  {
    // C and F are formally B♯ and E♯.
    name: "F♯ Lydian",
    status: "favorite",
    character: "Floating, unusual, slightly cosmic",
    scale: "F♯ G♯ A♯ C C♯ D♯ F",
    left: "F♯ C♯ G♯ D♯ A♯",
    right: {
      "F♯ major": "F♯ A♯ C♯",
      "G♯ major": "G♯ C D♯",
      "A♯ minor": "A♯ C♯ F",
      "C♯ major": "C♯ F G♯",
      "D♯ minor": "D♯ F♯ A♯",
    },
  },
  {
    name: "E Dorian",
    status: "trying",
    character: "Moody but open",
    scale: "E F♯ G A B C♯ D",
    left: "E B A D G",
    right: {
      "E minor": "E G B",
      "G major": "G B D",
      "D major": "D F♯ A",
      "A major": "A C♯ E",
      "F♯ minor": "F♯ A C♯",
    },
  },
  {
    name: "E Lydian",
    status: "trying",
    character: "Lifted, a step toward F♯ Lydian",
    scale: "E F♯ G♯ A♯ B C♯ D♯",
    left: "E B F♯ C♯ D♯",
    right: {
      "E major": "E G♯ B",
      "C♯ minor": "C♯ E G♯",
      "B major": "B D♯ F♯",
      "F♯ major": "F♯ A♯ C♯",
      "D♯ minor": "D♯ F♯ A♯",
    },
  },
];
