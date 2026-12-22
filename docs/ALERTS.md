# Early warnings

The rules live in [`metrics.py`](../sternwarte/metrics.py), their texts in [`texts.py`](../sternwarte/texts.py).

| Rule | Level | Appears when |
|---|---|---|
| `collector_down` | urgent | the repository list could not be read for 24 hours |
| `traffic_never` | urgent | no traffic fetch has ever succeeded |
| `traffic_stale` | urgent | the last successful traffic fetch is older than 36 hours |
| `visitors_drop` | act | visitors of 7 days are below 60 % of the 7 days before, which had at least 20 |
| `issue_unanswered`, `pr_unanswered` | act | opened by an outsider more than 48 hours ago, without a comment from owner, member or collaborator; bots do not count |
| `ci_failing` | act | the newest finished run of a workflow on the default branch failed |
| `low_conversion` | notice | at least 100 visitors in 14 days and less than 1 new star per 100 |
| `pr_open_long` | notice | an answered outside pull request is open for more than 14 days |
| `stars_stalled` | notice | at least 5 stars, and none new for 14 days |
| `stars_lost` | notice | at least 2 stars taken back in 7 days |
| `release_old` | notice | last release older than 45 days, with newer pushes |
| `views_spike` | chance | at least 30 views on the newest day and 3 times the median of the 7 days before |
| `stars_rising` | chance | at least 5 new stars in 7 days and twice as many as in the 7 days before |
| `publication_new` | chance | somebody published something about the repository in the last 72 hours |
| `publication_worked` | chance | a publication of the last 21 days has the verdict `clear`, and stars rose too or the site itself sent the visitors, see [PUBLICATIONS.md](PUBLICATIONS.md) |

Weekly windows end at the newest complete day GitHub has reported, normally yesterday (UTC).
