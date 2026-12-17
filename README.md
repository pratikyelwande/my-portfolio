# Pratik Yelwande · Portfolio

Static React, TypeScript, and Vite site. The hero loads Three.js on demand. Its links work with the static image when motion is reduced or WebGL 2 is unavailable. Fonts are bundled locally. No backend, API keys, or environment variables are required.

## Run locally

Use Node.js 22.12+ or 24 LTS and npm. From the project directory, run the following commands and open the address Vite prints.

```sh
npm install
npm run dev
```

## Build and host

```sh
npm run build
npm run preview
```

The build type-checks the source and writes the site to `dist/`. Preview serves that build locally. For a clean install in CI, use `npm ci` with the included lockfile.

For static hosting, use `npm run build` and select `dist` as the output directory, or copy its contents to the host’s public folder. Keep the assets and HTML together. Relative asset URLs support both a domain root and a subdirectory. Section links use URL fragments, so no routing rules are needed.

## Update content

Edit `src/portfolio.ts` for the five projects, repository URLs, technology labels, case notes, current work, and skills. The first project is featured and the first three appear in the constellation. Optional links stay hidden while empty.

- Set `contact.linkedin` to your LinkedIn profile URL.
- Set `contact.email` to a public contact address without the mailto prefix.
- Use the international dialing code in `contact.phone`. Spaces are removed for the call link.
- Put the résumé PDF in `public/` and set `contact.resume` to its relative path, such as `./resume.pdf`.

Edit the introduction and experience in `src/App.tsx` and social preview text in `index.html`. Rebuild after changes. In preview, check each constellation link by keyboard and tap, the source and demo guide, and the static hero with reduced motion enabled.
