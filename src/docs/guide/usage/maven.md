---
title: "Maven | Linter and Formatter"
description: Run Robusta from Maven with the robusta-maven-plugin.
---

# Maven

The `rs.robusta:robusta-maven-plugin` plugin exposes goals that run the native
executable for the running platform, which the plugin fetches from the
repositories that served it.

## Configure the plugin

Add the plugin to your project's `pom.xml`:

```xml
<build>
  <plugins>
    <plugin>
      <groupId>rs.robusta</groupId>
      <artifactId>robusta-maven-plugin</artifactId>
      <version>0.4.0</version>
    </plugin>
  </plugins>
</build>
```

## Requirements

The plugin requires Maven 3.1 or later, running on Java 8 or later.

## Run a goal

```sh
mvn robusta:check
mvn robusta:check-diff
mvn robusta:check-fix
```

| Goal                                                            | Effect                                        |
| --------------------------------------------------------------- | --------------------------------------------- |
| `robusta:check`                                                 | Verify formatting and lint findings.          |
| `robusta:check-diff`                                            | Preview formatting and safe lint fixes.       |
| `robusta:check-fix`                                             | Write formatting and safe lint fixes.         |
| `robusta:format` / `robusta:format-diff` / `robusta:format-fix` | Check, preview, or apply formatting.          |
| `robusta:lint` / `robusta:lint-diff` / `robusta:lint-fix`       | Check, preview, or apply safe lint fixes.     |
| `robusta:config`                                                | Print the module's resolved configuration.    |
| `robusta:init`                                                  | Create a starter configuration in the module. |
| `robusta:version`                                               | Print the native executable's version.        |

The goals have no default lifecycle phase. Invoke `robusta:check` explicitly
when you want it in CI.

## Pass command-line options

`robusta.args` appends options to a fixed goal:

```sh
mvn robusta:lint-fix -Drobusta.args="--unsafe-fixes --report-unused-suppressions"
```

List the built-in rules through the lint goal:

```sh
mvn robusta:lint -Drobusta.args="--rules"
```

## Multi-module builds

Robusta finds its source-run root at the nearest ancestor of Maven's starting
directory containing `.mvn`; without one, it uses Maven's starting directory.
Source goals run from that root, scoped to their selected module directories,
so the modules share its [suppression baseline](./linter/baseline). Configuration
goals run in the selected module's directory.

For source goals, a selected module covers the modules inside it that configure
the same options, and their goals are skipped. This holds for goals invoked on
the command line and for goals bound to the same lifecycle phase, and includes a
module in a Git repository of its own. `robusta:config`, `robusta:init`, and
`robusta:version` run only in the outer module, whatever their options.

A shared lock serializes plugin processes, including with Maven's `-T` option.

## Examples

A complete Maven project that applies the plugin, to copy when starting a
project:

- [Maven](https://github.com/robusta-rs/robusta-example/tree/main/maven)
