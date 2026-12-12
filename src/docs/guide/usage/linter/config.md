---
title: "Configuration | Linter"
description: Configure Robusta's linter using a robusta.yaml file.
---

# Configuration

Robusta works out of the box, but most teams commit a `robusta.yaml` to keep
linting consistent across local runs, builds, and CI.

This page focuses on lint configuration: rules, categories, overrides, and run
options. Formatting is configured in the same file; see the formatter's
[Configuration](../formatter/config).

## Create a config file

To generate a starter config in the current directory:

```sh
robusta init
```

Robusta uses the nearest `robusta.yaml` at or above each Java file's
directory. You can also pass a config explicitly, which disables
[nested config](./nested-config) lookup:

```sh
robusta lint -c ./robusta.yaml
# or
robusta lint --config ./robusta.yaml
```

A minimal configuration looks like this:

```yaml [robusta.yaml]
lint:
  categories:
    correctness: deny
  rules:
    unused-import: warn
```

## Configuration file format

A configuration file is a YAML mapping. Every section is optional. The
top-level fields are:

- `format`: Formatting options such as line width, indentation, import order,
  and Javadoc, and their overrides for file patterns.
- `lint`: Rule and category severities, rule settings, their overrides for
  file patterns, and run-wide options.
- `ignore-patterns`: Ignore additional files from the config file.

For a complete list of fields, see the
[Config file reference](./config-file-reference).

## JSON schema

`robusta init` starts the file with a `yaml-language-server` modeline that
points at Robusta's JSON Schema. Editors with YAML language support use it for
validation, completion, and option descriptions.

## Configure run options

Use `lint.options` for run-wide behavior:

```yaml [robusta.yaml]
lint:
  options:
    deny-warnings: true
    max-warnings: 10
    report-unused-suppressions: warn
```

- `lint.options.deny-warnings` is equivalent to passing `--deny-warnings`.
- `lint.options.max-warnings` is equivalent to passing `--max-warnings`.
- `lint.options.report-unused-suppressions` sets the severity of
  [unused suppressions](./ignore-comments#report-unused-suppressions).

CLI flags take precedence when both CLI and config values are present.
`lint.options` is only supported in the main configuration, the one that
applies to the current directory. A nested config that sets it is rejected.

## Configure rules

Rules are configured under `lint.rules`.

A rule value is either:

- a severity: `allow`, `warn`, or `deny`
- a severity and the rule's settings: `[severity, settings]`

```yaml [robusta.yaml]
lint:
  rules:
    unused-import: deny
    modifier-order: warn
    unused-local-variable: allow
```

### Severity values

- Disable the rule: `allow`
- Report findings as warnings: `warn`
- Report findings as errors, failing the run: `deny`

### Rule settings

To configure a rule's settings, use a list:

```yaml [robusta.yaml]
lint:
  rules:
    unused-local-variable: [warn, { ignore-pattern: "^unused" }]
```

All available rules are listed in the [Rules reference](./rules).

### Override severity from the CLI

For quick experiments, you can adjust severity from the command line using:

- `-A` / `--allow`
- `-W` / `--warn`
- `-D` / `--deny`

Arguments apply after the configuration, from left to right, and a rule value
in a matching [override](#overrides) applies after them:

```sh
robusta lint -D unused-import -W modifier-order -A unused-local-variable
```

## Enable groups of rules with categories

Categories let you set the severity of rules with similar intent. By default,
`correctness` rules warn and the other categories are allowed.

```yaml [robusta.yaml]
lint:
  categories:
    correctness: deny
    suspicious: warn
    style: warn
```

The categories are:

- `correctness`: Code that is wrong, or a variable, declaration, or statement
  that does nothing and does not write out what Java does implicitly.
- `suspicious`: Code that is probably wrong but can be intended.
- `pedantic`: A declaration or statement that writes out what Java does
  implicitly.
- `style`: Code that Java can write in a shorter or more conventional form.

A rule set under `lint.rules` overrides its category. You can also change
categories from the CLI with the same `-A`, `-W`, and `-D` options, and `all`
selects every rule:

```sh
robusta lint -D correctness -W style
```

## Overrides

Use `lint.overrides` to apply different rule values to specific files:

```yaml [robusta.yaml]
lint:
  overrides:
    - files: ["**/src/test/**"]
      rules:
        unused-local-variable: allow
    - files: ["legacy/**"]
      exclude-files: ["legacy/api/**"]
      rules:
        unused-import: allow
```

Each override entry has:

- `files` (required): Glob patterns to match files.
- `exclude-files` (optional): Glob patterns to exclude from this override.
- `rules`: Rule values to apply.

Glob patterns are resolved relative to the directory containing
`robusta.yaml`.

## Precedence

Each option takes the first available value:

1. The value from the last matching override that sets it.
2. A command-line flag, where one exists.
3. An explicit value in `robusta.yaml`.
4. Robusta's built-in default.

An option set to `null`, or left empty, counts as omitted.

## Next steps

- [Nested configs](./nested-config): Per-directory configuration for
  multi-module builds.
- [Ignore files](./ignore-files): Default ignores, `.gitignore` handling, and
  ignore patterns in config or on the command line.
- [Config file reference](./config-file-reference): Full schema and field
  documentation.
