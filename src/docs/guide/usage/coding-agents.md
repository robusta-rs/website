---
title: "Coding agents | Linter and Formatter"
description: Have coding agents format and lint their Java changes with Robusta.
---

# Coding agents

A coding agent can format and lint the Java code it writes. Tell it which
commands to run in `AGENTS.md`, or have Claude Code run Robusta after each edit.

## AGENTS.md

Put the commands for your build in an `AGENTS.md` file at the root of the
project:

::: code-group

```md [Gradle]
## Linting and formatting

- Run `./gradlew robustaCheckFix` after you change Java files.
- Run `./gradlew robustaCheck --args="--deny-warnings"` before you finish, and
  fix what it reports.
```

```md [Maven]
## Linting and formatting

- Run `mvn robusta:check-fix` after you change Java files.
- Run `mvn robusta:check -Drobusta.args="--deny-warnings"` before you finish,
  and fix what it reports.
```

```md [Native]
## Linting and formatting

- Run `robusta check --fix` after you change Java files.
- Run `robusta check --deny-warnings` before you finish, and fix what it
  reports.
```

:::

[Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) and
[Claude Code](https://code.claude.com/docs/en/memory#agents-md) load the file
at the start of a session, so restart an open one to apply a change. In a
project that has a `CLAUDE.md`, Claude Code loads that file instead; add the
line `@AGENTS.md` to it to include both.

When Robusta detects a coding agent, it reports findings in the compact
[`agent` format](./output-formats#reporter-agent) by default.

## Claude Code

A [hook](https://code.claude.com/docs/en/hooks-guide#auto-format-code-after-edits)
makes Claude Code run Robusta on every file it edits, without being asked.

The hook checks one file at a time, so it calls the native executable, which
the Gradle and Maven plugins do not put on your `PATH`. It needs the
[native executable](./quickstart#install) and
[`jq`](https://jqlang.org/download/). Add it to the project's
`.claude/settings.json`, next to any settings already there:

```json [.claude/settings.json]
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "robusta check --fix --no-error-on-unmatched-pattern \"$(jq -r .tool_input.file_path)\""
          }
        ]
      }
    ]
  }
}
```

Each edited `.java` file is formatted and gets the safe lint fixes; other files
are left alone. The `/hooks` command in Claude Code lists the hook once it is
set up.

## Notes on Robusta

What an agent may assume from other tools, and how Robusta differs:

- Layout is Robusta's job: do not adjust it by hand or run a second Java
  formatter, since the next run formats the file again
- `robusta check` and `robusta format` write nothing without `--fix`; they only
  report
- Formatting options belong in [`robusta.yaml`](./config); flags such as
  `--line-width` do not exist
- Paths are files or directories, as in `robusta check src/main/java`; Robusta
  does not expand glob patterns
