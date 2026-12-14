# Codebase Map

## Areas

- `src/string.ts` holds the whole library: one class, private type aliases, no other module.
- `src/string.spec.ts` is its test file, excluded from the build by `tsconfig.json`.
- `CHANGELOG.md` holds released versions, `CHANGELOG-unreleased.md` the pending entries and ideas, `CHANGELOG-template.md` the section layout.
- `.github/workflows/` holds one workflow per gate, plus the npm publication.

## Entry points

- `src/string.ts` is the only entry; `npm run build` compiles it to the path `package.json` names in `main`.
