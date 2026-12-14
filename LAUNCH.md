# Launch checklist: julieryan.co.uk on GitHub Pages

Checked against GitHub's Pages docs on 7 Dec 2026. Do the steps in this order: verifying the domain first stops anyone else claiming it while DNS is half set up.

## 1. Verify the domain on your GitHub account

1. On GitHub, click your profile picture → **Settings** → **Pages** (under "Code, planning, and automation").
2. Click **Add a domain**, enter `julieryan.co.uk` and click **Add domain**.
3. GitHub shows a TXT record. Add it at your registrar:

   | Type | Name / host | Value |
   | --- | --- | --- |
   | TXT | `_github-pages-challenge-julieryan-creator` | the code GitHub shows you |

   (Some registrars want the full name, `_github-pages-challenge-julieryan-creator.julieryan.co.uk`.)
4. Back on GitHub, open the **⋯** menu next to the domain → **Continue verifying** → **Verify**. If it fails, wait a while: DNS can take up to 24 hours.
5. **Keep this TXT record forever.** Removing it un-verifies the domain.

## 2. Create the repo and push

Create a public repo, `julieryan-creator/julieryan.co.uk`, and push this folder to `main` (Claude Code can do this for you).

## 3. Turn on Pages for the repo

Go to the repo → **Settings** → **Pages**.

1. **Build and deployment → Source:** choose **GitHub Actions**. Don't choose "Deploy from a branch": the workflow in `.github/workflows/deploy.yml` does the building.
2. **Custom domain:** enter `julieryan.co.uk` (no `www`) and click **Save**. No CNAME file is needed, because GitHub ignores it when you deploy with Actions.

## 4. Set the DNS records at your registrar

Delete any default A, AAAA or CNAME records the registrar added for `@` and `www` (often a parking page), then add:

| Type | Name / host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `julieryan-creator.github.io` |

Optional, for IPv6 (add these as well as the A records, not instead of them):

| Type | Name / host | Value |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

Don't add a wildcard (`*`) record.

Because the custom domain is the apex, GitHub automatically redirects `www.julieryan.co.uk` to `julieryan.co.uk` once both records are in place.

## 5. Turn on HTTPS

Back in the repo → **Settings** → **Pages**, tick **Enforce HTTPS**. The checkbox can take up to 24 hours to become available while GitHub issues the certificate. Once it's ticked, `http://` redirects to `https://`.

## 6. Check it

```bash
dig julieryan.co.uk +short
```

```bash
dig www.julieryan.co.uk +short
```

```bash
curl -sI http://julieryan.co.uk | head -3
```

```bash
curl -sI https://www.julieryan.co.uk | head -3
```

The first should list the four 185.199.x.153 addresses, and the second `julieryan-creator.github.io.` followed by those addresses. The two `curl` commands should each show a `301` redirect to `https://julieryan.co.uk/`.
