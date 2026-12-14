# Ecosystem

```mermaid
flowchart LR
  Agent([Agent])
  Vcs["GitHub · vcs.md"]
  Tracker["GitHub Issues · backlog.md"]
  Ci["GitHub Actions · deployment.md"]
  Npm["npm registry · package.md"]
  Codecov["Codecov"]
  Stryker["Stryker dashboard"]

  Agent -- cli --> Vcs
  Agent -- cli --> Tracker

  Vcs -- "push" --> Ci
  Vcs -- "release created" --> Ci
  Ci -- "release created" --> Npm
  Ci -- "push, coverage report" --> Codecov
  Ci -- "push, mutation report" --> Stryker
```

## Services

- The library calls no external service at runtime.
- Codecov and the Stryker dashboard only receive reports from CI, authenticated by repository secrets.
