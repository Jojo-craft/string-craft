# Coding Assertions

## Gates

| Command | When | Proves |
| --- | --- | --- |
| `npm run lint` | before commit, and in CI | ESLint and Prettier rules hold |
| `npm run build` | before commit, and in CI | the code type-checks and emits |
| `npx vitest run` | before commit | every test passes, in a run that exits |
| `npm run test:coverage` | in CI | tests pass and coverage is reported |
| `npm run test:mutation` | before a release, and in CI | the tests kill the mutants of `src/string.ts` |

## Prerequisites

- Node and `npm ci` are enough; nothing has to run in the background.
- No hook runs before a commit or a push: the gates are run by hand.
- `npm run test:mutation` is slow and must run alone; locally its dashboard reporter needs `STRYKER_DASHBOARD_API_KEY`.
