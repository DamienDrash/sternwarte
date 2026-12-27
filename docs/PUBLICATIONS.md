# Publications and their effect

## Where Sternwarte looks

Each source is asked at most once a day per repository. A source that fails is logged and costs no other figure.
Private repositories are not searched for at all: only referring sites and your feeds, which are read without naming a
repository, can bring entries for them.

| Source | Finds | Date |
|---|---|---|
| GitHub | files in repositories of others that contain `owner/name`; lists with fewer than 20 stars, forks and unmerged submissions are left out | the merged pull request, otherwise the commit that brought the entry |
| Hacker News | stories and comments that name the repository or its homepage, through the free [Algolia API](https://hn.algolia.com/api) | exact |
| Feeds in `STERNWARTE_FEEDS` | entries whose text or links name the repository or its homepage | exact |
| Referring sites | sites that sent visitors, without search engines, assistants and your own pages | the day the site first appeared; unknown if it was there from the start |
| X, only with `X_BEARER_TOKEN` | posts of the last seven days with a link to the repository, through the official API, which X charges for | exact |
| By hand | anything else | yours |

```bash
sternwarte publication my-repo https://x.com/someone/status/1870000000000000000 --title "A kind post"
sternwarte publication my-repo https://blog.example/review --date 2026-12-01
```

The address of a post on X contains its time, so it needs no date.

Not searched: Reddit, Bluesky and Lobsters answered automated searches without a login with an error on 2026-12-22. X is
not read with browser cookies, because that breaks its rules and risks the account. Links from X and Reddit still show up as referring sites.

## How the effect is judged

The 7 days before the day of publication are compared with that day and the 6 days after it, for visitors and for stars.

| Verdict | Meaning |
|---|---|
| `clear` | visitors or stars rose by more than chance usually explains, and nothing else is known from 3 days before to 6 days after |
| `shared` | the same rise, but a release or another publication lies in that span |
| `none` | the difference is within the usual fluctuation |
| `early` | fewer than two complete days after the publication are known |
| `no_baseline` | fewer than 4 known days before it, for example because the repository was too young |
| `undated` | the date is unknown |

"More than chance usually explains" means: with counts treated as random arrivals, the rise is at least 3 standard deviations
and 10 for visitors, and at least 2 standard deviations and 3 for stars.

**This is a coincidence in time, not a proof.** Something Sternwarte does not know may have caused the rise. Visitors a site
sent itself (from GitHub's referrers) are the stronger hint, and they are shown next to the publication.
The warning that recommends a channel therefore appears only if stars rose clearly too, or the site sent at least a quarter of the additional visitors.

## What others do

- [daily-stars-explorer](https://github.com/emanuelef/daily-stars-explorer) shows mentions on Hacker News, Reddit, YouTube and GitHub beside the star history.
- [Launch-Day Diffusion](https://arxiv.org/abs/2511.04453) measures 138 launches on Hacker News in a window of 7 days before and after.
- [Borges and Valente](https://arxiv.org/abs/1908.04219) compare the 3 days before and after a post and name the channels popular projects use.
