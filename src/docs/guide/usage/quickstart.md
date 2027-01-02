---
title: "Quickstart | Linter and Formatter"
description: Add Robusta to a Java project, then format and lint it.
---

# Quickstart

Add Robusta to your build, run it once, and then look up the command for what you
want to do next.

## Install

::: code-group

```kotlin [Gradle]
// build.gradle.kts
plugins {
    id("rs.robusta") version "0.4.0"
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
      <version>0.4.0</version>
    </plugin>
  </plugins>
</build>
```

:::

To run Robusta without a build tool, install the native executable:

::: code-group

```sh [Linux and macOS]
curl -fsSL https://robusta.rs/install.sh | sh
```

```powershell [Windows]
powershell -c "irm https://robusta.rs/install.ps1 | iex"
```

```sh [Homebrew]
brew install robusta-rs/java/robusta
```

:::

The install scripts put `robusta` in `~/.local/bin`, and print how to add that
directory to your `PATH` if it is not there. Homebrew works on Linux and macOS.
The Windows executable is for x86-64 only.

If you cannot use these commands, download `robusta-<target>` for your platform
from [GitHub Releases](https://github.com/robusta-rs/robusta/releases), rename it
to `robusta` (`robusta.exe` on Windows), make it executable, and put it on your
`PATH`.

List formatting differences and lint findings, and leave the files as they are:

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

Write the formatting and the safe lint fixes to the files:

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

The [CLI reference](./cli) describes every command and option.

```sh
robusta check [OPTIONS] [PATH]...
```

Without a `PATH`, Robusta checks the current directory.
`robusta format` runs only the [formatter](./formatter), and `robusta lint`
only the [linter](./linter). Formatting options are set in the configuration
file, not on the command line.

## Common workflows

### Create a config file

Write a starter `robusta.yaml` to the current directory:

```sh
robusta init
```

The command fails if the file already exists. [Configuration](./config) explains
what you can set in it.

### Fix problems

Format, and apply the safe lint fixes:

```sh
robusta check --fix
```

Add the unsafe fixes, which may change what the code does or stop it compiling:

```sh
robusta check --fix --unsafe-fixes
```

[Automatic fixes](./linter/automatic-fixes) explains the difference.

### Preview changes

Print a unified diff of the changes instead of writing them:

```sh
robusta check --diff
```

### List files that differ

```sh
robusta check --list-different
```

A path you did not expect here may be a [file to ignore](./ignore-files).

### Ignore files

Skip files for one run:

```sh
robusta check --ignore-pattern "generated/" --ignore-pattern "*Generated.java"
```

[Ignore files](./ignore-files) shows how to skip them in every run.

### Fail CI reliably

List the errors and hide the warnings:

```sh
robusta check --quiet
```

Let any warning fail the run:

```sh
robusta check --deny-warnings
```

Set how many warnings a run may have:

```sh
robusta check --max-warnings 0
```

[Setup CI](./ci) has jobs for GitHub Actions and GitLab CI.

### Use machine-readable output

Print the report as JSON:

```sh
robusta check --reporter json
```

[Output formats](./output-formats) shows this format and the others.

### Piping file contents

Format and fix one document from standard input, resolving configuration as
if it were at the given path:

```sh
cat Example.java | robusta check --fix --stdin-filepath src/main/java/Example.java
```

### Inspect the effective configuration

Show the settings that apply to the current directory:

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

The [Rules reference](./linter/rules) has a page for each rule.

## Next steps

- [Configuration](./config): change the formatting, the rules, and their
  severities
- [Gradle](./gradle) and [Maven](./maven): run Robusta from your build
- [Setup editors](./editors): see findings and format files as you edit
- [Setup CI](./ci): fail a build on unformatted code or lint errors
- [Suppression baseline](./linter/baseline): adopt a rule in existing code
- [Sorting](./formatter/sorting): choose the order of imports
- [CLI reference](./cli)
