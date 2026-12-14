# Architecture

## Stack

- TypeScript in strict mode, compiled by `tsc` alone: no bundler, one output module with its declaration file.
- Libraries: none at runtime. Every dependency is a dev dependency, and new code must keep it so.

## Config

- No environment variable is read by the library.
- CI secrets live in the GitHub repository settings and are named in `.github/workflows/`.

## Decisions

- The exported class is named `String` on purpose, to read like the .NET type it mirrors.
- Null handling uses loose equality (`value == undefined`) to catch `null` and `undefined` in one test.
- The published package ships `src` beside the compiled output, so consumers can read the sources.

## Constraints

- Lint forbids `console`, and requires an explicit return type on every function.
- Formatting is Prettier through ESLint: single quotes, semicolons, lines up to 120 columns.
- Every public method carries a JSDoc block, kept in the output because `removeComments` is off.

## Placement

- A new method goes in `src/string.ts`, with its negated twin when it is a check.
- A new method is also documented in `README.md` and listed in `CHANGELOG-unreleased.md`.

## Gotchas

- Importing `String` shadows the global one in the importing file; inside `src/string.ts` the name is the class too.
- `tsconfig.json` emits ES modules while `package.json` declares no module type, so Node reads the output as CommonJS.
- `npm test` starts vitest in watch mode outside CI and never exits; use `npx vitest run`.
- A `dist/` folder newer than the sources makes Stryker's TypeScript checker skip its build and flag no compile error; `pretest:mutation` deletes it.
