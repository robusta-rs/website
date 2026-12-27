---
title: "Gradle | Linter and Formatter"
description: Run Robusta from Gradle with the rs.robusta plugin.
---

# Gradle

The `rs.robusta` plugin registers formatting and lint tasks. They run the
native executable for the running platform, which the plugin fetches from the
project's repositories.

## Apply the plugin

Apply the plugin in the root project's `build.gradle.kts`, and declare a
repository that serves Maven Central:

```kotlin
plugins {
    id("rs.robusta") version "0.3.0"
}

repositories {
    mavenCentral()
}
```

::: warning Not on the Gradle Plugin Portal yet
Gradle is still reviewing version 0.3.0 for the Plugin Portal. Until it is
approved, let Gradle find the plugin on Maven Central by adding this at the top
of `settings.gradle.kts`, or `mavenCentral()` to the `pluginManagement`
repositories already there:

```kotlin
pluginManagement {
    repositories {
        mavenCentral()
        gradlePluginPortal()
    }
}
```

:::

The root project's tasks cover every project inside it. Apply the plugin in an
inner project too if it should have tasks of its own.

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
| `robustaConfig`                                            | Print the project's resolved configuration.    |
| `robustaInit`                                              | Create a starter configuration in the project. |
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

When a build runs the same source task in a project and in one inside it, with
the same options, the outer run covers both and the inner task is skipped. This
includes an inner project in a Git repository of its own. `robustaConfig`,
`robustaInit`, and `robustaVersion` run only in the outer project, whatever
their options.

A shared build service serializes Robusta tasks, including with `--parallel`.

## Examples

Complete Gradle projects that apply the plugin, to copy when starting a
project:

- [Kotlin DSL](https://github.com/robusta-rs/robusta-example/tree/main/gradle-kotlin)
- [Groovy DSL](https://github.com/robusta-rs/robusta-example/tree/main/gradle-groovy)
