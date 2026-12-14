# Package

## Distribution

- Consumers run `npm i string-craft`, then `import { String } from 'string-craft'`.
- The artifact ships the compiled output, `src`, the changelog and the config files listed under `files` in `package.json`.
- The compiled output is git-ignored and built in CI at publication, never committed.

## Compatibility

- Semantic Versioning, recorded in `CHANGELOG.md` in the Keep a Changelog layout.
- Removing or renaming a public member, or changing a return type, is breaking.
- A changed return value on invalid input has shipped as a minor version before.
