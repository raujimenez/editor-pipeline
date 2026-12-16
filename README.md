# editor-pipeline

A tool to help video editors who work with many clients find clips from Twitch streams.

## Planned workflow

Editors who cut YouTube videos from Twitch streams currently have to watch or scrub through long VODs to find the moments worth clipping. The intended flow is:

1. An editor picks a client's Twitch channel (or a specific stream/VOD).
2. The tool pulls that channel's available clips and/or VOD highlights.
3. Candidate clips are listed per client so the editor can browse, preview and shortlist them.
4. Selected clips are handed off to the editor for download and cutting.

This outline is based on the repository description and is subject to change.

## Current status

Early scaffold only. The app renders a "Work in progress" page; none of the Twitch integration, clip browsing or client management is implemented yet.

## Stack

- [React 18](https://react.dev/) + TypeScript
- [Vite](https://vite.dev/) (dev server and builds), [Vitest](https://vitest.dev/) (tests)

## Development

Requires Node.js 20.19+ (or 22.12+).

```sh
npm install
npm run dev        # dev server at http://localhost:3000
npm run typecheck  # tsc --noEmit
npm test           # run unit tests
npm run build      # type-check, then production build into build/
```
