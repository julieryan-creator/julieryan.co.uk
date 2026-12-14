# julieryan.co.uk — site spec

Dec 7, 2026 · @Julie

## Purpose

julieryan.co.uk is a personal home on the web: a place to share what I'm building, thinking and doing. It is not a CV or a job pitch.

- **Tone:** first person, curious, informal. It should read like me talking, not like a LinkedIn summary.
- **Grows over time:** it launches small and new sections appear as I have things to put in them. There should be no empty sections or "coming soon" pages.
- **Shows the craft:** the site itself is a design piece, so how it looks matters as much as what it says.
- **Out of scope:** CV download, "hire me" calls to action, contact forms, testimonials.

## Launch scope

Launch with a homepage and a projects section, and build the writing section without showing it until the first post exists. That keeps day one small without needing a rebuild later.

| Part | At launch | Why |
| --- | --- | --- |
| Homepage with a "now" block | Live | Says who I am and what I'm into at the moment. The now block is easy to update and keeps the site feeling current. |
| Projects | Live, 3 entries | Vinted agent, running coach and funnel teardown generator (marked in progress). These already exist, so the section isn't empty. |
| Writing | Built, hidden | Templates and routing exist, but the nav link and listing only appear once one post is published. |
| About | Not a separate page | The homepage intro covers it. Add a page later if it grows. |

Anything else, such as running or design and copy work, gets added as a project or post when there's something to show.

## Pages and content

The site has six page types. Every project and post is its own Markdown file.

| Page | URL | Contents |
| --- | --- | --- |
| Home | / | Big intro line, 2–3 sentences about me, the now block (3–5 short lines plus its last-updated date), the 3 latest projects, the latest posts once writing is live, and links to GitHub and LinkedIn |
| Projects index | /projects | Every project as a card: title, one-line summary, status (live / in progress / archived), tags, thumbnail |
| Project page | /projects/\[slug\] | Why I built it, what it does, how I built it (including using Claude Code), what I learned, plus links to the repo and demo and optional screenshots |
| Writing index | /writing | Posts, newest first, with date and reading time. Hidden until one post is published |
| Post | /writing/\[slug\] | Title, date, body, and next/previous links |
| 404 | — | On-brand not-found page that links home |

**Project fields:** title, summary, status, date, tags, repo URL, demo URL (optional), thumbnail (optional), featured (true/false).

**Post fields:** title, summary, date, tags, draft (true/false).

**Footer on every page:** name, GitHub, LinkedIn, an RSS link once writing is live, and the year.

## Look and feel

Bold and designed, so the site looks like it came from someone with a design eye, not a template. Confident typography does most of the work. Effects stay restrained.

- **Type:** an oversized, characterful display face for headings and the homepage intro, paired with a clean, readable sans for body text. Fonts are self-hosted, with no third-party font requests.
- **Colour:** one strong signature accent, plus a near-black and an off-white. Use colour in large blocks, not sprinkled around. Both light and dark modes follow the system setting, and the accent works in both.
- **Layout:** an editorial grid that breaks deliberately, such as an oversized intro, asymmetric project cards or a big number or word as a graphic. Plenty of white space.
- **Detail:** hover states, a custom cursor or link underline treatment, and a subtle page-load reveal. Every motion effect turns off when the reduced-motion setting is on.
- **Must not:** use stock illustrations, gradients that look generic, emoji as decoration, or anything that reads as a default template.
- **Accessibility:** text contrast meets WCAG 2.2 AA, focus states are visible, and every page works at 320px wide.

## Tech and hosting

The site is a static site built with Astro from Markdown files. GitHub Actions deploys it to GitHub Pages every time I push to main.

- **Repo:** julieryan-creator/julieryan.co.uk (public).
- **Framework:** Astro, using content collections for projects and writing, with typed frontmatter so a broken file fails the build. Pages should need little or no client-side JavaScript.
- **Styling:** plain CSS with custom properties for the design tokens (colours, type scale, spacing) in one file, so the look can be changed in one place.
- **Deploy:** the official GitHub Pages Action, triggered on push to main. Any branch other than main only gets a build check.
- **Domain:** apex julieryan.co.uk is the main address and www redirects to it. HTTPS is enforced. The domain is also verified in GitHub's Pages settings, which stops anyone else claiming it.
- **DNS (set at the registrar):** A records for the apex pointing at GitHub Pages' IPs (185.199.108.153, .109.153, .110.153, .111.153, checked against GitHub's docs at setup time) and a CNAME for www pointing at julieryan-creator.github.io.
- **SEO and sharing:** title and description on every page, Open Graph and Twitter card tags, a default social image in the site's style, sitemap.xml and robots.txt.
- **Analytics:** none at launch, so no cookie banner is needed.

## Adding content later

To add or change anything, I ask Claude Code, for example "add a post about X" or "update my now block". To make that reliable, the repo carries its own instructions.

- **CLAUDE.md in the repo root:** explains where content lives, the frontmatter for projects and posts, the tone of voice, the design rules from this spec, and the steps to preview and deploy.
- **Content folders:** src/content/projects/ and src/content/writing/, one Markdown file per entry. Images go next to the file that uses them.
- **Now block:** a single file, src/content/now.md, with an updated date in its frontmatter.
- **Drafts:** a draft post is visible locally but excluded from the live build.
- **Templates:** an example project file and an example post file, both marked as drafts, for Claude Code to copy.
- **Preview:** npm run dev runs the site locally and npm run build must pass before pushing.

## Done when

- [ ] https://julieryan.co.uk loads over HTTPS, and www and http both redirect to it
- [ ] Homepage, projects index, 3 project pages and the 404 page are live
- [ ] Writing is built but hidden: no nav link and no /writing page until one non-draft post exists
- [ ] Lighthouse scores 95 or more for performance, accessibility, best practice and SEO on the homepage and a project page (mobile)
- [ ] Layout holds from 320px to wide desktop, and every motion effect respects reduced motion
- [ ] Pushing to main deploys automatically, and a broken content file fails the build
- [ ] CLAUDE.md exists, and following it to add a test post works end to end

## Open questions

- [ ] Accent colour and fonts: do I pick these, or does Claude Code propose 2–3 directions first?
- [ ] Homepage intro line: what's the one sentence I want people to read first?
- [ ] Project write-ups: do I draft them, or does Claude Code draft from each repo's README for me to edit?
- [ ] Where is the domain registered, so I know where to set the DNS records?
- [ ] Analytics later: add a cookie-free option such as Plausible or GoatCounter, or none at all?

## Prompt for Claude Code

Paste this into Claude Code along with this spec, exported to Markdown and saved in the repo as SPEC.md.

```markdown
Build my personal site, julieryan.co.uk, from SPEC.md in this repo.

Work in this order and stop for my review after steps 1 and 3:
1. Propose 2-3 visual directions (accent colour, display + body font pairing, one homepage sketch each) that fit the "bold and designed" brief. Don't build yet.
2. Scaffold the Astro site, content collections, design tokens and the GitHub Pages deploy workflow.
3. Build the homepage, projects index, project page, writing templates (hidden until a post exists) and 404 page in the chosen direction.
4. Draft the three project entries from their GitHub repos' READMEs, marked as drafts for me to edit.
5. Write CLAUDE.md so future you knows how to add projects, posts and now-block updates.
6. Tell me exactly which DNS records to set and which GitHub Pages settings to change.

Check every item under "Done when" in SPEC.md before saying you're finished, and tell me which ones you couldn't verify.
```
