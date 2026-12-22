"""Early warnings in German and English: what happened, and what to do about it."""

ALERTS: dict[str, dict[str, tuple[str, str]]] = {
    "collector_down": {
        "de": (
            "Seit über 24 Stunden keine neuen Daten von GitHub",
            "Log des Dienstes prüfen: Ist GitHub erreichbar, ist der Token noch gültig?",
        ),
        "en": (
            "No new data from GitHub for more than 24 hours",
            "Check the service log: is GitHub reachable, is the token still valid?",
        ),
    },
    "traffic_never": {
        "de": (
            "Besucherzahlen fehlen: noch kein Abruf gelungen",
            "GitHub-Token mit „Administration: read“ hinterlegen. GitHub löscht diese Zahlen nach 14 Tagen.",
        ),
        "en": (
            "Traffic figures are missing: no fetch has succeeded yet",
            "Provide a GitHub token with “Administration: read”. GitHub deletes these figures after 14 days.",
        ),
    },
    "traffic_stale": {
        "de": (
            "Besucherzahlen stehen seit {since} still",
            "Token prüfen (abgelaufen, Recht „Administration: read“?). Ab {loss} gehen Tage unwiederbringlich verloren.",
        ),
        "en": (
            "Traffic figures have been standing still since {since}",
            "Check the token (expired, permission “Administration: read”?). From {loss} on, days are lost for good.",
        ),
    },
    "visitors_drop": {
        "de": (
            "{repo}: {percent} % weniger Besucher ({now} statt {before} in 7 Tagen)",
            "Weggefallene Quellen ansehen und einen neuen Anlass schaffen: Release, Beitrag oder Listeneintrag.",
        ),
        "en": (
            "{repo}: {percent} % fewer visitors ({now} instead of {before} in 7 days)",
            "See which referrers dried up and create a new occasion: a release, a post or a list entry.",
        ),
    },
    "views_spike": {
        "de": (
            "{repo}: Ansturm mit {views} Aufrufen an einem Tag (üblich: {median})",
            "Stärkste Quelle ist {source}. Jetzt dort antworten, und README und Installation prüfen.",
        ),
        "en": (
            "{repo}: rush of {views} views in one day (usual: {median})",
            "The strongest referrer is {source}. Answer there now, and check README and installation.",
        ),
    },
    "low_conversion": {
        "de": (
            "{repo}: {visitors} Besucher, aber nur {rate} % geben einen Stern",
            "Den ersten Bildschirm der README schärfen: Nutzen in einem Satz, Bild oder Animation, Installation in einem Befehl.",
        ),
        "en": (
            "{repo}: {visitors} visitors, but only {rate} % leave a star",
            "Sharpen the first screen of the README: benefit in one sentence, image or animation, one-command install.",
        ),
    },
    "issue_unanswered": {
        "de": (
            "{repo}: Issue #{number} wartet seit {days} Tagen auf eine Antwort: „{title}“",
            "Kurz antworten, auch ohne Lösung. Die erste Antwort entscheidet, ob jemand bleibt.",
        ),
        "en": (
            "{repo}: issue #{number} has waited {days} days for an answer: “{title}”",
            "Answer briefly, even without a fix. The first answer decides whether someone stays.",
        ),
    },
    "pr_unanswered": {
        "de": (
            "{repo}: Pull Request #{number} wartet seit {days} Tagen auf eine Antwort: „{title}“",
            "Durchsehen oder wenigstens sagen, wann das passiert.",
        ),
        "en": (
            "{repo}: pull request #{number} has waited {days} days for an answer: “{title}”",
            "Review it, or at least say when that will happen.",
        ),
    },
    "pr_open_long": {
        "de": (
            "{repo}: fremder Pull Request #{number} ist seit {days} Tagen offen",
            "Entscheiden: zusammenführen, konkret nachfordern oder freundlich schließen.",
        ),
        "en": (
            "{repo}: outside pull request #{number} has been open for {days} days",
            "Decide: merge it, ask for something concrete, or close it kindly.",
        ),
    },
    "stars_lost": {
        "de": (
            "{repo}: {count} Sterne in 7 Tagen zurückgenommen",
            "Letztes Release und neue Issues auf einen Auslöser prüfen.",
        ),
        "en": ("{repo}: {count} stars taken back in 7 days", "Check the last release and new issues for a trigger."),
    },
    "stars_stalled": {
        "de": (
            "{repo}: seit {days} Tagen kein neuer Stern",
            "Reichweite auffrischen: Themen (Topics) prüfen, passende Listen anschreiben, eine Neuerung zeigen.",
        ),
        "en": (
            "{repo}: no new star for {days} days",
            "Refresh its reach: review topics, submit to fitting lists, show something new.",
        ),
    },
    "stars_rising": {
        "de": (
            "{repo}: {now} neue Sterne in 7 Tagen (davor {before})",
            "Schwung nutzen: Release oder Beitrag vorziehen und offene Issues schnell beantworten.",
        ),
        "en": (
            "{repo}: {now} new stars in 7 days ({before} before)",
            "Use the momentum: bring a release or post forward and answer open issues quickly.",
        ),
    },
    "publication_new": {
        "de": (
            "{repo}: neu veröffentlicht: {title} ({count} in 3 Tagen)",
            "Hingehen, Fragen beantworten, danken. In einer Woche zeigt die Karte „Veröffentlichungen“ die Wirkung.",
        ),
        "en": (
            "{repo}: newly published: {title} ({count} in 3 days)",
            "Go there, answer questions, say thanks. In a week the card “Publications” shows the effect.",
        ),
    },
    "publication_worked": {
        "de": (
            "{repo}: nach „{title}“ kamen {visitors} Besucher und {stars} Sterne mehr als üblich",
            "Diesen Weg wieder nutzen: mit der nächsten Neuerung erneut dort erscheinen, auch mit anderen Repos.",
        ),
        "en": (
            "{repo}: after “{title}” came {visitors} visitors and {stars} stars more than usual",
            "Use this channel again: return with the next novelty, also with other repositories.",
        ),
    },
    "ci_failing": {
        "de": (
            "{repo}: CI auf dem Hauptzweig ist rot ({workflows})",
            "Reparieren: Ein rotes Abzeichen in der README kostet Vertrauen.",
        ),
        "en": ("{repo}: CI on the main branch is red ({workflows})", "Fix it: a red badge in the README costs trust."),
    },
    "release_old": {
        "de": (
            "{repo}: letztes Release vor {days} Tagen, seitdem gibt es neue Commits",
            "Ein Release schneiden, damit die Arbeit bei den Nutzern ankommt.",
        ),
        "en": (
            "{repo}: last release {days} days ago, with new commits since",
            "Cut a release so that the work reaches its users.",
        ),
    },
}


def alert_text(rule: str, **values) -> dict:
    return {
        lang: {"title": title.format(**values), "action": action.format(**values)}
        for lang, (title, action) in ALERTS[rule].items()
    }
