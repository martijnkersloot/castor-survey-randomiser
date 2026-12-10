# Castor survey randomiser

To send participants to a randomly chosen survey in Castor, you can use this script. Participants open a single link and are redirected to one survey from a list you define. It runs as a Cloudflare Worker and is deployed entirely through GitHub Actions, so nothing has to be installed locally.

| URL | Redirects to |
|---|---|
| `your-domain.org/` | random survey from pool `"/"` (top level) |
| `your-domain.org/survey-2` | random survey from pool `"survey-2"` |

Any other path returns 404.

## Setup

1. Click **Use this template** and create your own (private) repository.
2. Edit these files in the repository:
   - `src/surveys.js`: put your Castor open-survey links in one or more pools. The key `"/"` is the top-level URL of your domain; any other key is a path (`"survey-2"` becomes `your-domain.org/survey-2`). Remove pools you do not need.
   - `wrangler.toml`: replace `your-domain.org` with your own domain.
3. Add two secrets under **Settings → Secrets and variables → Actions**:
   - `CLOUDFLARE_ACCOUNT_ID`: shown on the Workers & Pages overview page in Cloudflare.
   - `CLOUDFLARE_API_TOKEN`: Cloudflare → My Profile → API Tokens → use the "Edit Cloudflare Workers" template and add Zone → Workers Routes → Edit and Zone → DNS → Edit for your domain.
4. Commit to `main`. The workflow runs the tests and deploys. You can also run it manually via **Actions → Deploy → Run workflow**.

Prerequisite: your domain is a zone in your Cloudflare account (nameservers pointing to Cloudflare).

## Behaviour

- Every visit is an independent, uniformly random draw (302 redirect, `Cache-Control: no-store`).
- A participant who reloads may end up in a different survey.
- Paths are case-insensitive and ignore a trailing slash.
- Changing the survey links is a commit to `main`; the workflow does the rest.
