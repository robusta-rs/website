---
title: "Ignore files | Linter and Formatter"
description: See which Java files Robusta skips, and have it skip or keep others.
---

# Ignore files

Not every Java file in a repository is yours to change: a build writes some, and
others are copies of someone else's code. Robusta decides which files to skip by
the same rules on your machine, in a Gradle or Maven build, and in CI.

::: tip
Put the files to skip in `robusta.yaml`, not in command-line options. Everyone
on the project, and every Gradle or Maven run, then skips the same ones.
:::

Which files an ignore can cover depends on where you write it:

| Ignore                                                                | Covers                           |
| --------------------------------------------------------------------- | -------------------------------- |
| `--ignore-pattern` / `--ignore-path`                                  | Every file of the run            |
| `ignore-patterns` / `format.ignore-patterns` / `lint.ignore-patterns` | Files that use its configuration |

## Default ignores

Robusta selects `.java` files, but not:

- Files matched by `.gitignore` files in a selected directory, its
  subdirectories, and its parents up to the repository root, and by the
  repository's `.git/info/exclude` (your global Git ignore file has no effect)
- Version-control directories found inside a selected directory: `.git`, `.hg`,
  `.jj`, `.sl`, and `.svn`

Other files and directories whose names start with a dot are not skipped.

`.gitignore` applies only while Robusta searches directories. A Java file that it
matches is still formatted or linted when you name the file on the command line,
but naming an ignored directory selects nothing.

## `ignore-patterns`

In `robusta.yaml`, `ignore-patterns` lists what to skip, with the patterns you
would write in a `.gitignore` beside it.

```yaml [robusta.yaml]
ignore-patterns:
  - generated/
  - src/main/java/com/example/legacy/
```

The patterns of a [nested config](./nested-config) affect only files below its
directory, so a module can list its generated sources there. Robusta rejects a
pattern that contains `..`.

Top-level `ignore-patterns` apply to every command. To skip files only when
formatting, use `format.ignore-patterns`, and only when linting,
`lint.ignore-patterns`:

```yaml [robusta.yaml]
format:
  ignore-patterns:
    - src/main/java/com/example/generated/
lint:
  ignore-patterns:
    - src/test/resources/
```

Unlike `.gitignore`, these patterns also skip a file that you name on the
command line.

## Ignore from the command line

Two options skip more files for a single run.

`--ignore-path` reads patterns from a file, in gitignore syntax:

```sh
robusta check --ignore-path path/to/ignorefile
```

`--ignore-pattern` takes one pattern, relative to the current directory:

```sh
robusta check --ignore-pattern 'generated/' --ignore-pattern '*Generated.java'
```

The quotes stop your shell from replacing a pattern with the files it matches.

## Unignoring files

A pattern that starts with `!` selects files again that an earlier pattern
ignored. This configuration skips all of `generated/` but `Keep.java`:

```yaml [robusta.yaml]
ignore-patterns:
  - generated/**/*
  - "!generated/Keep.java"
```

The first pattern has to match the contents, as `generated/**/*` does. With
`generated/`, the directory itself is ignored, and `Keep.java` with it.

On the command line, the last matching `--ignore-pattern` decides, and a `!`
pattern re-includes only what an earlier `--ignore-pattern` excluded, not a
path an `--ignore-path` file excluded. No negation can select a file that
`.gitignore` ignores.
