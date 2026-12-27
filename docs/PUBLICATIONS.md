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
| X, only with `X_BEARER_TOKEN` | posts of the last seven days with a link to the repository, with author, through the official API, which X charges for (see [below](#x)) | exact |
| By hand | anything else | yours |

```bash
sternwarte publication my-repo https://x.com/someone/status/1870000000000000000 --title "A kind post"
sternwarte publication my-repo https://blog.example/review --date 2026-12-01
```

The address of a post on X contains its time, so it needs no date.

Not searched: Reddit, Bluesky and Lobsters answered automated searches without a login with an error on 2026-12-22. X is
not read with browser cookies, because that breaks its rules and risks the account. Links from X and Reddit still show up as referring sites.

### X

Without a token Sternwarte only knows from GitHub's referrers that visitors came through X, not from which post.

1. Create an app in the [developer portal of X](https://developer.x.com), buy credits and set a spending limit there.
2. Save its bearer token as `deploy/secrets/x_token`, readable for user 10001 only.
3. Add `X_BEARER_TOKEN_FILE=/run/sternwarte/x_token` to `deploy/.env` and run `docker compose up -d`.

Once a day Sternwarte asks for the posts of the last seven days with a link to the repository, at most the newest 100,
without reposts. So the views and replies of a post are updated for seven days; afterwards the last figures stay.
[X charged](https://docs.x.com/x-api/getting-started/pricing) $0.005 for each post read in December 2026, and $0.010
for each user. It does not say whether the author that comes with a post counts as one. A post therefore costs at most about
$0.11 over its seven days, and nothing is charged for a repository nobody posts about.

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

## How the page turns back time

The page has a time wheel. Turned back, it shows what Sternwarte knew then: a publication appears from the moment it
was first seen (`found_at`; rows from before that was recorded count from their date), and its verdict is the one of that
day, judged with the days that were complete then and the other events published until then. `metrics.py` computes
that history (`impact_history`), one entry for each day on which something changed; the last entry is the verdict of
today. The page picks an entry and judges nothing itself.

## Jumps

A day (UTC) *stands out* for a repository when it brought at least 5 stars and at least as many as a usual week. The
usual week is the median of the eight weeks before that day, counting only weeks in which the repository existed, and at
least 1. Standing-out days at most two days apart
form one *jump*. The rule needs only the day of a star, so it also holds with a read-only token.

The newest jump of the last 14 days gets a close-up in the galaxy: the stars of its strongest day over the hours they
were given. That needs at least 5 stars of that day whose time GitHub named; stars with only a day are counted beside it
and never placed on an hour. Older jumps, and jumps without known times, are marks in the galaxy.

Up to two publications are *candidates* for a jump: dated exactly, about the same repository, published from the day
before until the last star of the jump. This holds for every jump, also with a read-only token. Each gets a stage, from
the moment it was known:

| Stage | Meaning |
|---|---|
| open | no candidate is known (yet) |
| possible | published in time |
| probable | the first candidate, if more than half of the stars were recorded after it and no channel without a known moment sent more visitors |
| well supported | its site also sent at least 10 visitors in 14 days and at least a quarter of all the repository had |

Candidates after which more than half of the stars were recorded come first, among them the one whose site sent more
visitors, then the one with the greater reach, then the earlier one. GitHub's referrers name only the site: all posts on X
share the visitors of `t.co`.

Such a channel is, for example, X without a token: the referrers show at least 10 visitors from `t.co`, but not the post
or its time. The page then says that the cause is open and names the channel.

With a read-only token a star counts from the collection that first saw it, so it may be up to one interval
(`STERNWARTE_INTERVAL_HOURS`) older. A star of which only the day is known counts as neither before nor after a publication of that day.
There is no stage "confirmed": only you could say that, and Sternwarte does not store such a statement yet.
**All of this is nearness in time, never a proof.**

## What others do

- [daily-stars-explorer](https://github.com/emanuelef/daily-stars-explorer) shows mentions on Hacker News, Reddit, YouTube and GitHub beside the star history.
- [Launch-Day Diffusion](https://arxiv.org/abs/2511.04453) measures 138 launches on Hacker News in a window of 7 days before and after.
- [Borges and Valente](https://arxiv.org/abs/1908.04219) compare the 3 days before and after a post and name the channels popular projects use.
