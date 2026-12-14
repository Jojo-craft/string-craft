# Deployment

## Pipeline

- GitHub Actions runs build, lint, tests, coverage and mutation testing as separate workflows on every push.
- Nothing gates a merge: the workflows report after the push to `main`.
- `.github/workflows/npm-publish.yml` publishes when a GitHub release is created.

## Release

- Move the pending entries of `CHANGELOG-unreleased.md` into `CHANGELOG.md`, then bump `version` in `package.json`.
- Create a GitHub release whose tag equals that version exactly; the publish job fails on a mismatch.
- The job lints, builds and tests, then runs `npm publish` with the npm token secret.
- Rollback is a new patch release; a published version is never overwritten.
