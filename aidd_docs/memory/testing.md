# Testing

## Layers

| Change | Test |
| --- | --- |
| a new or changed method | unit tests in `src/string.spec.ts`, run by `npx vitest run` |
| a change in a condition or a boundary | a mutation run with `npm run test:mutation`, then tests for the surviving mutants |

## Conventions

- Nothing is mocked: every method is pure and tested through the public `String` class.
- One `describe` per method, nested under the root `describe('String')`.
- Test names read `Should ... when ...`; value sets go through `it.each`, grouped by expected result.
- A check and its negated twin each get their own `describe`.
- Tests stay in `src/string.spec.ts`; the `.spec.ts` suffix keeps them out of the build.
- Narrowest run: `npx vitest run -t "<method name>"`.
