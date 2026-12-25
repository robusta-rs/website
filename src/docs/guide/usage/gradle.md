---
title: "Gradle | Linter and Formatter"
description: Run Robusta from Gradle with the rs.robusta plugin.
---

# Gradle

The `rs.robusta` plugin registers formatting and lint tasks. They run the
native executable for the running platform, which the plugin fetches from the
repositories that served it.

## Apply the plugin

Apply the plugin once in `settings.gradle.kts`, so it applies to every project:

```kotlin
plugins {
    id("rs.robusta") version "0.2.0"
}
```

## Requirements

The plugin requires Gradle 7.3 or later, running on Java 8 or later.

## Run a task

```sh
./gradlew robustaCheck
./gradlew robustaCheckDiff
./gradlew robustaCheckFix
```

| Task                                                       | Effect                                         |
| ---------------------------------------------------------- | ---------------------------------------------- |
| `robustaCheck`                                             | Verify formatting and lint findings.           |
| `robustaCheckDiff`                                         | Preview formatting and safe lint fixes.        |
| `robustaCheckFix`                                          | Write formatting and safe lint fixes.          |
| `robustaFormat` / `robustaFormatDiff` / `robustaFormatFix` | Check, preview, or apply formatting.           |
| `robustaLint` / `robustaLintDiff` / `robustaLintFix`       | Check, preview, or apply safe lint fixes.      |
| `robustaConfigShow`                                        | Print the project's resolved configuration.    |
| `robustaConfigInit`                                        | Create a starter configuration in the project. |
| `robustaVersion`                                           | Print the native executable's version.         |

Robusta tasks are not attached to Gradle's `check` task automatically. Invoke
`robustaCheck` explicitly in CI.

## Pass command-line options

`--args` appends options to a task's command:

```sh
./gradlew robustaLintFix --args="--unsafe-fixes --report-unused-suppressions"
```

List the built-in rules through the lint task:

```sh
./gradlew robustaLint --args="--rules"
```

## Multi-project builds

Source tasks run from the root project's directory, scoped to the selected
project's directory. This keeps source runs on the root
[suppression baseline](./linter/baseline). Configuration tasks run from the selected
project's directory.

```sh
./gradlew :app:robustaCheck
```

An enclosing source run can cover an inner task when its operation, options,
working directory, and source coverage match. Covered tasks are skipped after
a successful enclosing run. Native-pruned directories and nested repository
boundaries can require separate runs; physical nesting alone does not
guarantee coverage.

A shared build service serializes Robusta tasks, including with `--parallel`.

## Examples

Complete Gradle projects that apply the plugin, to copy when starting a
project:

- [Kotlin DSL](https://github.com/robusta-rs/robusta-example/tree/main/gradle-kotlin)
- [Groovy DSL](https://github.com/robusta-rs/robusta-example/tree/main/gradle-groovy)
