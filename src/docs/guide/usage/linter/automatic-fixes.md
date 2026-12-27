---
title: "Automatic fixes | Linter"
description: Fix lint findings with robusta lint --fix, and see the changes first.
---

# Automatic fixes

Robusta can fix some of the findings it reports. It leaves your files as they are
until you pass `--fix`.

No fix raises the source language level: Java 8 input stays valid Java 8 after
every fix mode.

`robusta lint --rules` shows which rules provide fixes.

## Safe fixes

After a safe fix, the code still compiles and does what it did before. `--fix`
applies only safe fixes:

```sh
robusta lint --fix
```

With `check`, `--fix` applies safe lint fixes first and then formatting.

## Unsafe fixes

An unsafe fix may change what the code does or stop it compiling, so review the
result. `--unsafe-fixes` adds these to the safe ones:

```sh
robusta lint --fix --unsafe-fixes
```

`--unsafe-fixes` alone is rejected: it widens what `--fix` writes or what a
preview shows.

## Preview fixes

`--diff` prints the changes as a unified diff instead of writing them, and
`--list-different` prints only the paths that would change. Both preview safe
fixes; add `--unsafe-fixes` to include unsafe fixes:

```sh
robusta lint --diff --unsafe-fixes
```

`--fix` cannot be combined with a preview.

## Gradle and Maven

`robustaLintFix`, `robustaCheckFix`, `robusta:lint-fix`, and
`robusta:check-fix` apply safe fixes. Pass `--unsafe-fixes` as a
[command-line option](../gradle#pass-command-line-options) to include unsafe
fixes:

::: code-group

```sh [Gradle]
./gradlew robustaLintFix --args="--unsafe-fixes"
```

```sh [Maven]
mvn robusta:lint-fix -Drobusta.args="--unsafe-fixes"
```

:::

## Rule support

A rule can have safe fixes, unsafe fixes, both, or none. Where the context rules
the edit out, such as a comment inside the code it would remove, Robusta reports
the finding without a fix.
