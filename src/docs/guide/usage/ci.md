---
title: "Setup CI and other integrations | Linter and Formatter"
description: Run Robusta in CI from Gradle or Maven.
---

# Setup CI and other integrations

Once your CI runs Robusta, a change with unformatted code or a lint error fails
the build.

## CI

The jobs below run Robusta through the [Gradle](./gradle) or [Maven](./maven)
plugin. Apply the plugin and commit your `robusta.yaml` first.

`robustaCheck` and `robusta:check` verify formatting and report lint findings
without writing. They fail when a file is not formatted or error-level
findings remain. Warnings fail the run only under `--deny-warnings`,
`--max-warnings`, or the matching
[run options](./config#configure-run-options). Neither is attached to the
build's own `check` task or lifecycle, so invoke it explicitly.
`robustaFormat` and `robustaLint`, or `robusta:format` and `robusta:lint`, run
only the formatter or the linter.

### GitHub Actions

Save this workflow as `.github/workflows/robusta.yml`:

::: code-group

```yaml [Gradle]
name: Robusta

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  robusta:
    runs-on: ubuntu-latest
    steps:
      # A version tag can be moved to other code. To rule that
      # out, pin each action to a commit SHA.
      - uses: actions/checkout@v7
        with:
          persist-credentials: false
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: 21 # your project's Java version
      - run: ./gradlew robustaCheck
```

```yaml [Maven]
name: Robusta

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  robusta:
    runs-on: ubuntu-latest
    steps:
      # A version tag can be moved to other code. To rule that
      # out, pin each action to a commit SHA.
      - uses: actions/checkout@v7
        with:
          persist-credentials: false
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: 21 # your project's Java version
      - run: mvn --batch-mode robusta:check
```

:::

Robusta detects GitHub Actions and reports its findings as workflow commands,
which GitHub shows as annotations on the affected lines. `--reporter` selects
another format.

### GitLab CI

This job goes in `.gitlab-ci.yml`:

::: code-group

```yaml [Gradle]
robusta:
  image: eclipse-temurin:21 # your project's Java version
  stage: test
  script:
    - ./gradlew robustaCheck
```

```yaml [Maven]
robusta:
  image: maven:3-eclipse-temurin-21 # your project's Java version
  stage: test
  script:
    - mvn --batch-mode robusta:check
```

:::

With the native executable, `robusta check --reporter gitlab` writes a
[Code Quality report](https://docs.gitlab.com/ci/testing/code_quality/#code-quality-report-format)
to standard output, which a job can save and upload as a `codequality`
artifact.

## Other integrations

### Gradle and Maven

The [Gradle plugin](./gradle) and [Maven plugin](./maven) fetch the native
executable for the running platform and run it from your build.
