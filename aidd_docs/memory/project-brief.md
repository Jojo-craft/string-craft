# Project Brief

## Purpose

- `string-craft` is a TypeScript library of string checks and conversions, published on npm.
- It mirrors the static helpers of the .NET `String` type, so callers stop rewriting null and blank guards.

## Users

- TypeScript developers importing the package into their own code.

## Domain language

| Term | Meaning |
| --- | --- |
| empty | the zero-length string `""` |
| blank | empty, or made only of white-space characters |
| alpha | letters only, accented letters included |
| special character | any character that is neither a letter, a digit nor white-space |
| basic strong password | at least twelve characters mixing lower case, upper case and a special character |

## Key features

| Feature | Entry |
| --- | --- |
| Every check, conversion and helper | a static member of the `String` class in `src/string.ts` |

## Business rules

- Every public member is static; the class is never instantiated.
- A check ships with its negated twin: `isX` with `isNotX`, `containsX` with `notContainsX`.
- A nullable input never throws: a check returns `false`, a conversion returns a neutral value (`0`, `false`, `""`).
- `join` is the exception and throws on a `null` or `undefined` value.
- `toNumber` returns `0` on an invalid number, never `NaN`.
