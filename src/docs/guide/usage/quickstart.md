---
title: "Quickstart | Linter and Formatter"
description: Install Robusta and learn the common formatting and linting workflows.
---

# Quickstart

This page shows how to set up Robusta and the most common workflows, with
copy-paste commands.

## Install

::: code-group

```kotlin [Gradle]
// build.gradle.kts
plugins {
    id("rs.robusta") version "0.3.0"
}

repositories {
    mavenCentral()
}
```

```xml [Maven]
<!-- pom.xml -->
<build>
  <plugins>
    <plugin>
      <groupId>rs.robusta</groupId>
      <artifactId>robusta-maven-plugin</artifactId>
      <version>0.3.0</version>
    </plugin>
  </plugins>
</build>
```

:::

::: warning Gradle needs one more step for now
Gradle is still reviewing version 0.3.0 for the Plugin Portal. Until it is
approved, also [add Maven Central to the plugin repositories](./gradle#apply-the-plugin).
:::

::: tip Native executable
Robusta is also available as a native executable. Download `robusta-<target>`
for your platform from [GitHub Releases](https://github.com/robusta-rs/robusta/releases),
rename it to `robusta` (`robusta.exe` on Windows), make it executable, and put
it on your `PATH`.
:::

Check formatting and lint findings without writing files:

::: code-group

```sh [Gradle]
./gradlew robustaCheck
```

```sh [Maven]
mvn robusta:check
```

```sh [Native]
robusta check
```

:::

Format files and apply safe fixes:

::: code-group

```sh [Gradle]
./gradlew robustaCheckFix
```

```sh [Maven]
mvn robusta:check-fix
```

```sh [Native]
robusta check --fix
```

:::

The [Gradle](./gradle) and [Maven](./maven) pages list every task and goal.

## Usage

For the complete list of options, see the [CLI reference](./cli).

```sh
robusta check [OPTIONS] [PATH]...
```

If `PATH` is omitted, Robusta checks the current working directory.
`robusta format` runs only the [formatter](./formatter), and `robusta lint`
only the [linter](./linter). Formatting options are set in the configuration
file, not on the command line.

## Common workflows

### Create a config file

Create a starter `robusta.yaml` in the current directory:

```sh
robusta init
```

It refuses to overwrite an existing file. Then customize `robusta.yaml` as
needed. See [Configuration](./config).

### Fix problems

Format files and apply safe fixes:

```sh
robusta check --fix
```

Also apply unsafe fixes (may change what the code does or stop it compiling):

```sh
robusta check --fix --unsafe-fixes
```

See [Automatic fixes](./linter/automatic-fixes) for guidance on when to use
each mode.

### Preview changes

Print a unified diff of the changes instead of writing them:

```sh
robusta check --diff
```

### List files that differ

```sh
robusta check --list-different
```

This is useful for configuring [files to ignore](./ignore-files).

### Ignore files

Add ignore patterns from the command line:

```sh
robusta check --ignore-pattern "generated/" --ignore-pattern "*Generated.java"
```

See [Ignore files](./ignore-files).

### Fail CI reliably

Only report errors:

```sh
robusta check --quiet
```

Fail if any warnings are found:

```sh
robusta check --deny-warnings
```

Fail if warnings exceed a threshold:

```sh
robusta check --max-warnings 0
```

See [CI setup](./ci).

### Use machine-readable output

Select a report format:

```sh
robusta check --reporter json
```

See [Output formats](./output-formats) for every format.

### Piping file contents

Format and fix one document from standard input, resolving configuration as
if it were at the given path:

```sh
cat Example.java | robusta check --fix --stdin-filepath src/main/java/Example.java
```

### Inspect the effective configuration

Print the configuration that applies to the current directory:

```sh
robusta config
```

List the files `check` would process:

```sh
robusta config --files
```

### List available rules

```sh
robusta lint --rules
```

The full list is in the [Rules reference](./linter/rules).

## Next steps

- Configure formatting, rules, and ignores: [Configuration](./config)
- Run Robusta from your build: [Gradle](./gradle), [Maven](./maven)
- [Setup CI](./ci)
- Adopt a rule in existing code: [Suppression baseline](./linter/baseline)
- Learn advanced features: [sorting](./formatter/sorting)
- [CLI reference](./cli)
