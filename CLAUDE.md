# julieryan.co.uk

Julie's personal site: a home for what she's building, thinking and doing. It's a static Astro site built from Markdown and deployed to GitHub Pages when `main` is pushed. The full brief is in `SPEC.md`.

Julie isn't an engineer. Explain what you're doing in plain English, and tell her exactly what to run.

## Where things live

| What | Where |
| --- | --- |
| Projects | `src/content/projects/<slug>.md`, one file per project. The file name is the URL: `/projects/<slug>` |
| Posts | `src/content/writing/<slug>.md`, one file per post. URL: `/writing/<slug>` |
| Now block | `src/content/now.md` |
| Homepage intro, GitHub/LinkedIn links | `src/site.ts` |
| Colours, fonts, type scale, spacing | `src/styles/tokens.css` (the only place to change the look) |
| Global styles and all motion | `src/styles/global.css` |
| Page templates | `src/pages/`, `src/layouts/Base.astro`, `src/components/` |
| Templates to copy | `src/content/projects/_example-project.md`, `src/content/writing/_example-post.md` |
| Default social image | `public/og-default.png` (regenerate with `design/og-image-generator.mjs`) |

Images go next to the Markdown file that uses them, referenced with a relative path (`./screenshot.png`). Files whose names start with `_` are ignored by the site.

## Common requests

### "Add a post about X"
1. Copy `src/content/writing/_example-post.md` to `src/content/writing/<short-slug>.md` (lowercase, hyphens).
2. Fill in the frontmatter (see below). Set `date` to today.
3. Write the post in Julie's voice (see Tone). If she gave you notes, work from them, and don't invent facts, results or opinions she didn't give you. Mark gaps with `<!-- TODO: ... -->`.
4. Leave `draft: true` unless she says to publish. Show her the draft at http://localhost:4321/writing/<slug> with `npm run dev`.
5. To publish: set `draft: false`, run `npm run build`, then commit and push to `main` (ask first).

The first published post switches writing on everywhere automatically: the Writing nav link, `/writing`, the homepage's latest posts, the RSS link in the footer and `/rss.xml`. You don't need to change any templates.

### "Add a project"
1. Copy `src/content/projects/_example-project.md` to `src/content/projects/<slug>.md`.
2. Fill in the frontmatter. The body uses four sections: **Why I built it**, **What it does**, **How I built it** (including how Claude Code helped) and **What I learned**.
3. If there's a README in the project's repo, draft from it, but rewrite it in Julie's voice rather than copying it.
4. Leave `draft: true` until she's happy with it.

### "Update my now block"
Edit the list in `src/content/now.md`: 3–5 short lines, each one a single line in the first person, without the "I". **Always set `updated` to today's date.**

### "Change the intro line" / "Add my LinkedIn"
Edit `src/site.ts`. The headline is split in two: `headline` (bold grotesk) and `headlineAccent` (orange serif italic, usually the last few words).

## Frontmatter

A file with missing or wrong frontmatter **fails the build**, which is intended. The schema is in `src/content.config.ts`.

**Projects**

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | |
| `summary` | yes | One line, at most 140 characters |
| `status` | yes | `live`, `in-progress` or `archived` |
| `date` | yes | `YYYY-MM-DD`, when it started. Projects are listed newest first |
| `tags` | no | e.g. `[claude-code, agents]` |
| `repo` | no | Full GitHub URL. Leave out if the repo is private |
| `demo` | no | Full URL |
| `thumbnail` | no | Relative path to an image next to the file, e.g. `./thumb.png` |
| `thumbnailAlt` | if thumbnail is set | Describe what the image shows |
| `featured` | no | `true` puts it first on the homepage (the homepage shows 3) |
| `draft` | no | `true` = only visible in `npm run dev` |

**Posts**

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | |
| `summary` | yes | 1–2 sentences, at most 200 characters. Used in listings, RSS and social cards |
| `date` | yes | `YYYY-MM-DD` |
| `tags` | no | |
| `draft` | no | `true` = only visible in `npm run dev` |

**Now:** `updated` (`YYYY-MM-DD`), required.

## Tone of voice

- First person, curious and informal. It should read like Julie talking, not a LinkedIn summary.
- Short sentences, plain words, British spelling.
- Be honest about what didn't work. "What I learned" is the most interesting part.
- No hype ("revolutionary", "game-changing"), no emoji, no calls to hire her.
- Never invent results, numbers or quotes. Ask, or leave a TODO.

## Design rules

These come from `SPEC.md`. Keep them when changing templates.

- **Type:** Bricolage Grotesque (heavy, oversized) for headings. Fraunces italic for accent words only, and Instrument Sans for body text. The fonts are self-hosted via `@fontsource-variable`, so never add Google Fonts or any other third-party request.
- **Colour:** one orange accent plus near-black and off-white. Use orange in big solid blocks (like the Now band) with dark text on top. **Never put orange text on the page background**: use `--color-accent-ink`, which passes WCAG AA. Light and dark mode follow the system setting.
- **Layout:** an editorial grid that breaks on purpose, with plenty of space. It must work at 320px wide.
- **Motion:** restrained, with no JavaScript. **Every animation or transition goes inside `@media (prefers-reduced-motion: no-preference)`.**
- **Never:** stock illustrations, generic gradients, emoji as decoration, anything that looks like a template, empty sections or "coming soon".
- **Accessibility:** text contrast at least 4.5:1 and visible focus states. Every image needs alt text, and should have empty alt only if it's purely decorative.
- **Out of scope:** CV download, "hire me", contact forms, testimonials, analytics or cookies.

## Preview and deploy

```bash
npm install        # first time only
npm run dev        # http://localhost:4321, drafts included
npm run build      # must pass before pushing (type-checks content, then builds)
npm run preview    # serve the production build, drafts excluded
```

- Pushing to `main` deploys automatically via `.github/workflows/deploy.yml`, and takes a minute or two. Other branches and pull requests only get a build check.
- Always run `npm run build` before committing. If it fails, the error names the file and the field.
- Ask Julie before committing or pushing.
