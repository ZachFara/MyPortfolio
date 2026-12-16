# 0007. Blog comments with giscus

- Status: accepted
- Date: 2026-12-15

## Context

The owner wants visitors to be able to leave light feedback on blog posts without building a
backend or a social platform. The site is static on GitHub Pages.

## Decision

Use giscus. `src/components/PostComments.jsx` loads `https://giscus.app/client.js` at the end of
each blog post. Each post maps by pathname to a GitHub Discussion in the `Announcements` category
of `ZachFara/MyPortfolio`, so only the owner and giscus can start threads. Reactions are on,
comments load lazily, and the theme is `transparent_dark`. A plain email link sits above the thread
for visitors without a GitHub account. No npm dependency is added.

## Consequences

- Commenting needs a GitHub login, which suits the audience and keeps spam down.
- Moderation happens in GitHub Discussions. The data stays in the repo if giscus is removed.
- The giscus GitHub app must stay installed on the repo, and Discussions must stay enabled.
