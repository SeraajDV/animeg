# animeg

A personal anime tracker for keeping a list of what you are watching, with the season and episode you are up to.

**Live demo:** https://animeg.netlify.app

## Overview

Enter a title, season and episode to add an entry to your list. Entries can be selected, edited, deleted and sorted alphabetically. The list is persisted in the browser with `redux-persist`, so it is kept between visits on the same device.

## Features

- Add anime with title, season and episode
- Edit and delete entries
- Toggle alphabetical sort order
- List persisted to local storage
- Animated Lottie logo

## Tech stack

- React 18 and Vite
- Redux Toolkit, React Redux and `redux-persist`
- `react-icons`, `lottie-react`
- ESLint

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

No environment variables are needed.

## Project structure

```
src/
  store.js             Redux store with persistence
  features/anime/      Anime slice (state and reducers)
  components/          Header, Logo, SearchOrAdd (input, add, sort), Main and Anime item
  assets/              Lottie logo and icon
```

## Deployment

Deployed on Netlify. Use `npm run build` as the build command and `dist` as the publish directory.
