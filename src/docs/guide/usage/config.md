---
title: "Configuration | Linter and Formatter"
description: What a robusta.yaml file can set for the formatter and the linter.
---

# Configuration

Every setting has a default, so Robusta also runs without a configuration file.
Commit a `robusta.yaml` to change the defaults for everyone on the project, for
its Gradle or Maven build, and for CI.

## Create a config file

`robusta init` writes a starter `robusta.yaml` to the current directory:

```sh
robusta init
```

Each Java file gets the nearest `robusta.yaml` at or above its directory. With
`-c` or `--config`, every Java file gets the file you name, and Robusta looks
for no [nested configs](./nested-config):

```sh
robusta check -c ./robusta.yaml
# or
robusta check --config ./robusta.yaml
```

This `robusta.yaml` sets the line width and makes every `correctness` finding an
error, except those of one rule:

```yaml [robusta.yaml]
format:
  line-width: 120
lint:
  categories:
    correctness: deny
  rules:
    unused-import: warn
```

## Configuration file format

`robusta.yaml` is a YAML mapping with three sections, all optional:

- `format`: Formatting options such as line width, indentation, import order,
  and Javadoc, and their overrides for file patterns.
- `lint`: Rule and category severities, rule settings, their overrides for
  file patterns, and run-wide options.
- `ignore-patterns`: Java files to skip besides the
  [default ignores](./ignore-files#default-ignores).

The [Config file reference](./config-file-reference) describes every field.

## JSON schema

`robusta init` starts the file with a `yaml-language-server` modeline that
points at Robusta's JSON Schema. Editors with YAML language support use it for
validation, completion, and option descriptions.

## Configure formatting

Formatting options live under `format`:

```yaml [robusta.yaml]
format:
  line-width: 100
  indent-style: space
  indent-width: 4
  javadoc: true
```

Import order is described in [Sorting](./formatter/sorting).

### `.editorconfig`

Where `robusta.yaml` omits one of the options on the right, Robusta takes the
`.editorconfig` property on the left:

- `indent_style` → `format.indent-style`
- `indent_size`, `tab_width` → `format.indent-width`
- `end_of_line` → `format.line-ending`
- `insert_final_newline` → `format.insert-final-newline`
- `max_line_length` → `format.line-width`

Robusta applies every section whose glob matches the Java file, `[*]` included.

```ini
[*]
indent_size = 4

[*.java]
max_line_length = 120
```

Robusta reads the `.editorconfig` files in each Java file's directory and its
parents:

- The search stops at the first file with `root = true`
- A closer file's matching sections take precedence, and `unset` removes a
  value a farther file set

## Configure run options

`lint.options` holds the settings that concern a run as a whole:

```yaml [robusta.yaml]
lint:
  options:
    deny-warnings: true
    max-warnings: 10
    report-unused-suppressions: warn
```

- `deny-warnings` fails the run on any warning, like `--deny-warnings`.
- `max-warnings` fails the run on more warnings than the number you set, like
  `--max-warnings`.
- `report-unused-suppressions` sets the severity of
  [unused suppressions](./linter/ignore-comments#report-unused-suppressions).

A flag on the command line wins over the option it corresponds to. Set
`lint.options` in the main configuration, the one that applies to the current
directory: Robusta rejects a nested config that has it.

## Configure rules

`lint.rules` maps the name of a rule to its value, in one of two forms:

- `severity`: one of `allow`, `warn`, and `deny`
- `[severity, settings]`: a severity, and settings that the rule defines

```yaml [robusta.yaml]
lint:
  rules:
    unused-import: deny
    modifier-order: warn
    unused-local-variable: allow
```

### Severity values

- `allow`: the rule is off
- `warn`: its findings are warnings
- `deny`: its findings are errors, which fail the run

### Rule settings

Settings go in the second item of the list:

```yaml [robusta.yaml]
lint:
  rules:
    unused-local-variable: [warn, { ignore-pattern: "^unused" }]
```

The [Rules reference](./linter/rules) has a page for each rule.

### Override severity from the CLI

To try a severity for one run without changing `robusta.yaml`, pass:

- `-A` / `--allow`
- `-W` / `--warn`
- `-D` / `--deny`

Robusta applies these flags over the configuration, in the order you write
them:

```sh
robusta lint -D unused-import -W modifier-order -A unused-local-variable
```

A rule value in a matching [override](#overrides) applies after the flags and
wins.

## Enable groups of rules with categories

Every rule belongs to a category, and one line sets the severity of all the
rules in it. By default, `correctness` rules warn and the other categories are
off.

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

The value of a rule under `lint.rules` wins over its category's. On the command
line, `-A`, `-W`, and `-D` take the name of a category too, or `all` for every
rule:

```sh
robusta lint -D correctness -W style
```

## Overrides

`format.overrides` and `lint.overrides` change settings for the files that a
glob matches:

```yaml [robusta.yaml]
format:
  overrides:
    - files: ["**/src/test/**"]
      options:
        line-width: 120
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

An entry takes these fields:

- `files` (required): Globs of the files to change settings for.
- `exclude-files` (optional): Globs of files to leave out, though `files`
  matches them.
- `options`, in `format.overrides`: The formatting options that change.
- `rules`, in `lint.overrides`: The rule values that change.

Globs start from the directory of the `robusta.yaml` they are in.

## Precedence

Each option takes the first available value:

1. The value from the last matching override that sets it.
2. A command-line flag, where one exists.
3. An explicit value in `robusta.yaml`.
4. A matching `.editorconfig` property, for the options it supports.
5. Robusta's built-in default.

An option set to `null`, or left empty, counts as omitted.

## Next steps

- [Nested configs](./nested-config): Give a module its own settings.
- [Ignore files](./ignore-files): See which files Robusta skips, and skip more.
- [Config file reference](./config-file-reference): Look up a field.
- [CLI reference](./cli): Look up a flag.
