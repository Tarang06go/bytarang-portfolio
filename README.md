# bytarang.

Tarang Agrawal’s personal portfolio for **bytarang.me**, built with Astro and TypeScript. The production build is static and serves its fonts and images locally.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Run `npm run check` for Astro and TypeScript diagnostics. Run `npm run build` to create `dist/`, then `npm run preview` to review the production build.

## Edit the portfolio

- `src/data/profile.ts` holds the public contact details, portrait, navigation and currently-building text. Set `resumeFile` to a file in `public/` to link an updated resume. Add dated entries to `resumeSections` to populate the resume and homepage timeline. Empty groups stay hidden.
- `src/content/work/` contains Markdown case studies. Each file supplies the title, summary, category, repository, sort order and technology list used throughout the site.
- `src/content/notes/` holds technical writing. Add Markdown with a title and description to create a note and route. Set `draft: true` to keep it out of the build.
- `src/styles/site.css` contains the theme tokens, typography, layouts and motion rules.
- `src/scripts/wave.ts` drives the interactive Lab. It opens with a still surface when reduced motion is enabled.
- On the homepage, the header terminal icon or Ctrl / Cmd + backtick opens the local terminal. Type `help` for commands, use Tab for completion, and use ↑ / ↓ for session history. The `date` command shows India time. Ctrl / Cmd + K opens the page index throughout the site.
- `src/scripts/dots.ts` renders the homepage dot field and handles pointer input. The animation pauses outside the viewport and when the tab is hidden. Reduced motion uses a static frame and an immediate theme switch.
- `PHOTO-CREDITS.md` records the sources of the daylight and night photographs.
- `src/pages/resume.astro` renders a printable resume from the profile and project collection.
- The portrait comes from [Tarang’s GitHub profile](https://github.com/Tarang06go). Project case studies link to their public sources where available.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` installs the locked dependencies, checks the source, builds the site and deploys the static artifact on each push to `main`. It also supports manual runs from the Actions tab.

The production domain is **bytarang.me**. Use **GitHub Actions** as the repository’s Pages source. The site URL is configured in `astro.config.mjs` and `public/CNAME` is included in the build.
