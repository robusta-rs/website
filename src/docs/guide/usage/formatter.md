---
title: Formatter
description: A deterministic Java formatter for layout, Javadoc, and import order.
outline: deep
---

# Formatter

Robusta's formatter lays out Java source, its Javadoc, and its imports. It runs
as `robusta format`, or together with the [linter](./linter) as
`robusta check`.

## Supported languages

The formatter covers `.java` files written in the finalized Java grammar
through Java 27. Preview features are not supported.

## Deterministic formatting

Formatting is deterministic and idempotent: formatting a formatted file changes
nothing. Line width, indentation, wrapping, blank lines, and import order are
configured per project, and options omitted from `robusta.yaml` are read from
[`.editorconfig`](./config#editorconfig).

## Built for scale

Our [benchmarks](https://github.com/robusta-rs/bench-formatter) show Robusta to
be approximately 9x faster than google-java-format and 7x faster than
open-java-format, even when those run in a warm JVM.

## Batteries included

- [Import sorting](./formatter/sorting#sort-imports) into sections and groups
- [Javadoc formatting](./config-file-reference#format-javadoc)

## Getting started

Apply the [Gradle](./gradle) or [Maven](./maven) plugin, or install the native
executable.

Check formatting without writing files:

::: code-group

```sh [Gradle]
./gradlew robustaFormat
```

```sh [Maven]
mvn robusta:format
```

```sh [Native]
robusta format
```

:::

Format files:

::: code-group

```sh [Gradle]
./gradlew robustaFormatFix
```

```sh [Maven]
mvn robusta:format-fix
```

```sh [Native]
robusta format --fix
```

:::

## Next steps

- [Quickstart](./quickstart)
- [Configuration](./config)
- [Setup editors](./editors)
- [Setup CI](./ci)

## References

- [CLI reference](./cli)
- [Config file reference](./config-file-reference)
