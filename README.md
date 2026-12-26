# Piano Noodle

A phone web app that sits on the music stand and shows which notes to explore. See [SPEC.md](SPEC.md).

- **App:** https://djnolan.github.io/piano-noodle/
- **Branch previews:** `https://djnolan.github.io/piano-noodle/preview/<branch>/`, with `/` in the branch name replaced by `-`

## Changing sets

Edit [`site/sets.js`](site/sets.js). The tests catch misspelled notes and wrong triads, and must pass before anything is published.

## Running it

There is no build step and nothing to install.

```
npm start   # http://localhost:8000
npm test
```

## Publishing

Every push publishes: `main` to the app address, any other branch to its preview address. Deleting a branch removes its preview. The published files live on the `gh-pages` branch, so **Settings > Pages** must be set to deploy from `gh-pages`, folder `/ (root)`.
