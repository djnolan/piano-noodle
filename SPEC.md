# Piano Noodling Companion

A phone web app that sits on the music stand and shows which notes to explore. It is a palette, not a teacher: no lessons, scores, progress tracking or prescribed progressions.

**Who it's for:** Dan, a beginner who learns by improvising slowly within a small set of notes.

**Setup:** a phone propped on an 88-key Yamaha digital keyboard. Both hands are usually busy.

## What a set is

- **Left hand:** about 5 single bass notes, used as drones and slow movement
- **Right hand:** 4–5 triads, played as single notes, arpeggios or full chords

The two hands are independent. Never imply that a bass note must match the current triad.

## Version 1

### Practice view

This is the main screen. Build it first.

- One set at a time, landscape, readable from about 2–3 feet away.
- A drawn piano keyboard with the set's notes marked. Left-hand and right-hand notes must be easy to tell apart, and not by color alone.
- Show about two octaves, not all 88 keys, which would be too small to read on a phone. The same notes repeat up and down the real keyboard.
- The triads are listed as large tap targets with their names and notes.
- Tap a triad to highlight it on the keyboard. The other triads then show which notes they share with it. Tap again to return to the full set.
- The screen stays awake while this view is open.
- Everything useful is visible without scrolling. Tapping is optional.

### Set library

- Open any set in one tap.
- Each set is marked **favorite** or **trying**. Changes are remembered on the phone.
- Each set lists its **neighbors**: other sets that share at least one triad, with the shared triads named.

Work out neighbors and shared notes from the data. Compare by the key on the piano, not the spelling, so B♯ and C count as the same note.

## Not in version 1

- **Sound.** The piano makes it. Tap-to-hear may be useful later for previewing sets away from the keyboard.
- **Responding to what's played.** This needs a MIDI connection, and iPhone browsers don't support one. Revisit after real use.
- **Generating sets in the app.** New sets are worked out in conversation with Claude, then added to the data file.
- **Accounts or a backend.**

## Starting sets

Keep these in one data file that is easy to edit by hand. Display note names as written here.

### G major / E minor (favorite)

Warm, earthy, slightly nostalgic

- Scale: G A B C D E F♯
- Left: G E D C A
- Right: G major (G B D), E minor (E G B), C major (C E G), D major (D F♯ A), A minor (A C E)

### E major / C♯ minor (favorite)

Bright, clean, slightly mysterious

- Scale: E F♯ G♯ A B C♯ D♯
- Left: E C♯ B A F♯
- Right: E major (E G♯ B), C♯ minor (C♯ E G♯), A major (A C♯ E), B major (B D♯ F♯), F♯ minor (F♯ A C♯)

### F♯ Lydian (favorite)

Floating, unusual, slightly cosmic

- Scale: F♯ G♯ A♯ C C♯ D♯ F (C and F are formally B♯ and E♯)
- Left: F♯ C♯ G♯ D♯ A♯
- Right: F♯ major (F♯ A♯ C♯), G♯ major (G♯ C D♯), A♯ minor (A♯ C♯ F), C♯ major (C♯ F G♯), D♯ minor (D♯ F♯ A♯)

### E Dorian (trying)

Moody but open

- Scale: E F♯ G A B C♯ D
- Left: E B A D G
- Right: E minor (E G B), G major (G B D), D major (D F♯ A), A major (A C♯ E), F♯ minor (F♯ A C♯)

### E Lydian (trying)

Lifted, a step toward F♯ Lydian

- Scale: E F♯ G♯ A♯ B C♯ D♯
- Left: E B F♯ C♯ D♯
- Right: E major (E G♯ B), C♯ minor (C♯ E G♯), B major (B D♯ F♯), F♯ major (F♯ A♯ C♯), D♯ minor (D♯ F♯ A♯)

**Check:** the neighbors should form a chain: G major, E Dorian, E major, E Lydian, F♯ Lydian.

## Guidelines for new sets

- Mix major and minor triads, with plenty of shared notes.
- Prefer modal, atmospheric colors over conventional major-key pop. Reference point: Aphex Twin's *Avril 14th*.
- Favor sets that neighbor an existing favorite.
- Keep explanations minimal: name, scale, left hand, right hand, a few words of character.

## Decide by trying it at the piano

- One keyboard for both hands, or a separate strip for the left hand?
- Is highlighting one triad at a time useful, or is the full set enough?
- Should the library become a visual map of connected sets?

## First step

Build only the practice view with the G major / E minor set. Put it on the phone, play with it for ten minutes, then decide what to change before building the library.
