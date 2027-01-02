# Mohammed Fouad Albakri · Mindscape

**[Live portfolio](https://mbakri-1.github.io/)** · [العربية](https://mbakri-1.github.io/ar/) · [Projects](https://mbakri-1.github.io/projects/) · [Contact](https://mbakri-1.github.io/contact/)

I study computer science at Effat University in Jeddah, with a focus on artificial intelligence. Explore the four buildings along the Red Sea coast to learn about me, see my work, explore my skills or get in touch.

For a faster way to browse, open [Quick View in plain HTML](https://mbakri-1.github.io/?read).

## Run this version

Use Node.js 22.13 or newer. The Pages build, local server and checks use only Node built-ins. No package install, API keys or external hosting services are needed.

```sh
npm run build
npm test
npm run preview
```

Open [the local preview](http://127.0.0.1:4076/). Try [Projects](http://127.0.0.1:4076/projects/), [an Arabic project](http://127.0.0.1:4076/ar/projects/masar/) and [the plain HTML view](http://127.0.0.1:4076/?read). Use a local HTTP server because asset URLs resolve from the domain root. Stop the server with Control-C. To rebuild and start the server in one step, run `npm run dev`.

## Edit the portfolio

- Edit the bilingual records in `mindscape/src/text.js`. The catalog, overview, related skills, Quick View and plain HTML use those records.
- To add a project, copy a complete record in the Projects list. Give it a unique lowercase slug, both translations and descriptive alt text. Put the matching WebP in `mindscape/assets/`. Omit the external link and its label if no public destination exists.
- Keep stable slugs for shared links. If removing a published path, plan a redirect and review its previously generated directory.
- Update the room templates, styles and interactions in `mindscape/src/`. Keep the photo, sound and illustration exports separate from working files. See the [font licenses](mindscape/FONT-LICENSES.txt) and [audio credits](mindscape/AUDIO-CREDITS.txt).
- Run the build and tests again. Commit the generated page directories, root HTML, sitemap and `mindscape/site.js` and `site.css` alongside the changes. The generator reads the source on each run. Any direct edits to generated files will be overwritten.

## Static routing

Each section and each project has its own HTML document under both `/` and `/ar/`. The server needs no rewrite rules. Existing bookmarks such as `/#projects` still open the relevant section. If scripts fail, each document already contains the page text and ordinary links. Add `?read` for the conventional view. Audio starts only on request.

The previous Vite and Worker configuration is retained for compatibility with the earlier repository. The Pages scripts do not use it. GitHub Pages serves the committed output directly. Review a change on its branch before merging into the publishing branch.
