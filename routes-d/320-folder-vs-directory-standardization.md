# #320 — Standardize use of folder versus directory

## Decision

Standardized on **directory** / **directories**.

Before this change, the current (non-versioned) docs under `docs/` used "directory"/"directories"
151+11 = 162 times versus "folder"/"folders" only 33+6 = 39 times, and several of the mixed pages
already used both terms for the same concept in adjacent sentences (e.g.
`docs/guides/docs-build-performance-tips.mdx` had a "folders" heading immediately followed by a
"directories" sentence). "Directory" was the clear existing majority term.

## Scope

- Only files under `docs/` (current/next docs) were touched, per `VERSIONING.md`: frozen snapshots
  under `docs/versions/v1.0.0/...` are "Never change after creation" and were left alone.
- The `folder-tree` component slug/identifier (`docs/guides/contributing.mdx`) was left as-is —
  it's a proper component name, not the generic term being standardized, and renaming it would
  break the actual component reference.
- No quoted material was changed.

## Files changed

- `docs/cli/add-feature-catalog.mdx`
- `docs/getting-started/installation.mdx`
- `docs/getting-started/introduction.mdx`
- `docs/guides/add-docs-page.mdx`
- `docs/guides/configure-sidebar.mdx`
- `docs/guides/contributing-checklist.mdx`
- `docs/guides/docs-build-performance-tips.mdx`
- `docs/guides/offline-reading.mdx`
- `docs/guides/package-managers-and-lockfiles.mdx`
- `docs/guides/stellar-dapp-audit-prep.mdx`
- `docs/guides/testing-horizon-soroban.mdx`
- `docs/search-bar.mdx`

## Verification

- `grep -rIn "\bfolders\?\b" docs/ --exclude-dir=versions` returns only the `folder-tree` component
  identifier in `docs/guides/contributing.mdx`, confirming no stray occurrences were missed.
