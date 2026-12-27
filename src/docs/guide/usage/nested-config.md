---
title: "Nested configuration files | Linter and Formatter"
description: Give a module or directory its own formatting and lint settings with a robusta.yaml of its own.
---

# Nested configuration files

A module of a multi-module build, or any other directory, can have a
`robusta.yaml` of its own. It then sets the formatting and lint rules for the
Java files below it.

To make Robusta skip a directory, [ignore it](./ignore-files) instead. That needs
no second `robusta.yaml`.

## How it works

Robusta looks for a `robusta.yaml` in the directory of the Java file, then in
each directory above it, and uses the first one it finds.

This project has one at its root and one for a generated client:

```
my-project/
├── robusta.yaml
├── app/
│   └── src/main/java/App.java
└── generated-client/
    ├── robusta.yaml
    └── src/main/java/Client.java
```

The two Java files get different configurations:

- `app/src/main/java/App.java` uses `my-project/robusta.yaml`
- `generated-client/src/main/java/Client.java` uses
  `my-project/generated-client/robusta.yaml`

## What to expect

A Java file takes its settings from one `robusta.yaml`, never from two. An
option that the nested config omits has its `.editorconfig` or default value,
whatever the `robusta.yaml` further up sets.

A severity you pass with `-A`, `-W`, or `-D` applies over nested configs as it
does over the one at the root. In both, a rule value in a matching
`lint.overrides` entry wins over the flag. [Precedence](./config#precedence) has
the full order.

Two flags give every Java file the same configuration:

- `-c` or `--config` uses the file you name.
- `--no-nested-config` uses the configuration that applies to the current
  directory, which is the main configuration.

Only the main configuration can set `lint.options`. A nested config that sets
it stops the run with an error.
