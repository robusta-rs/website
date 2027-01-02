---
title: "Inline suppressions | Linter"
description: Suppress lint findings with @SuppressWarnings or use robusta-disable-line and robusta-disable-next-line in line or block comments.
---

# Inline suppressions

To keep a rule on but leave the code of one finding as it is, suppress the
finding in the source with Java's `@SuppressWarnings` annotation or a disable
comment. To adopt a rule across an existing project, use a
[baseline](./baseline) instead.

The text of a disable comment, `//` or `/* */`, starts with
`robusta-disable-line` or `robusta-disable-next-line`. After that come the names
of the rules to suppress, separated by commas; without names, the comment
suppresses every rule. You can add an explanation at the end, after `--` with
whitespace on both sides.

## `@SuppressWarnings("robusta:<rule>")`

Suppress a rule on the annotated declaration:

```java
class Example {
    @SuppressWarnings("robusta:uppercase-long-suffix")
    long limit = 10l;
}
```

Entries can share an annotation with warning names for other tools:

```java
@SuppressWarnings({"unchecked", "robusta:unused-local-variable"})
void load() {
    int unused = 0;
}
```

`@SuppressWarnings("all")` suppresses all Robusta rules in the annotated
declaration too. Because other tools use `all`, Robusta does not report it as
an unused suppression or remove it.

## robusta-disable-line

Suppress findings that start on the line where the comment begins. The comment
must fit on one line.

```java
import java.util.Map; /* robusta-disable-line unused-import -- Kept to match generated source. */
```

## robusta-disable-next-line

Suppress findings that start on the line after the comment ends. The comment
must be on a line of its own.

```java
// robusta-disable-next-line unused-import -- Matches the upstream source.
import java.util.List;
```

## Report unused suppressions

A suppression can outlive the finding it was written for. On request, Robusta
reports every suppression that silences no finding, including those for rules
that are off.

Report them as warnings:

```sh
robusta lint --report-unused-suppressions
```

Report them at another severity:

```sh
robusta lint --report-unused-suppressions-severity deny
```

Robusta rejects a command line with both options.

To have them reported in every run, set the severity in the main configuration
file:

```yaml [robusta.yaml]
lint:
  options:
    report-unused-suppressions: warn # or allow or deny
```

To remove unused suppressions, add `--fix`:

```sh
robusta lint --report-unused-suppressions --fix
```

The fix removes Robusta-owned annotation entries while retaining warning
names used by other tools. A disable comment that suppresses nothing is removed
with its explanation.
