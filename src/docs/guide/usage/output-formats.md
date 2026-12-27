---
title: "Output formats | Linter and Formatter"
description: The report formats of Robusta, each with an example.
---

# Output formats

`--reporter` selects how Robusta writes its findings: for you to read, or for a
CI system or another program. Under `check` and `format`, files that are not
formatted are reported too.

The report goes to standard output. When standard output carries a document
instead, under `--diff`, `--list-different`, or `--stdin-filepath` with a fix
flag, the report goes to standard error.

## Available formats

### `--reporter=default`

Shows each finding in its source. Without `--reporter`, Robusta uses this format
except in [GitHub Actions](#reporter-github) and under a
[coding agent](#reporter-agent).

```
  ! unused-import: imported name `List` is never used
   ,-[Example.java:3:18]
 2 |
 3 | import java.util.List;
   :                  ^^^^
 4 |
   `----
  help: Remove the unused import.

Found 1 warning and 0 errors.
Finished in 0ms on 1 file with 5 rules using 14 threads.
```

### `--reporter=agent`

Outputs one compact line per finding. Robusta selects this format by default when
a [coding agent](./coding-agents) runs it.

```
Example.java:3:18: warning unused-import: imported name `List` is never used help: Remove the unused import.
```

### `--reporter=azure-devops`

Outputs [Azure Pipelines logging
commands](https://learn.microsoft.com/en-us/azure/devops/pipelines/scripts/logging-commands),
which Azure Pipelines shows as source annotations.

```
##vso[task.logissue type=warning;sourcepath=Example.java;linenumber=3;columnnumber=18;code=unused-import;]imported name `List` is never used

Found 1 warning and 0 errors.
Finished in 0ms on 1 file with 5 rules using 14 threads.
```

### `--reporter=checkstyle`

Writes findings as Checkstyle writes its XML report, so a CI plugin for
Checkstyle can show them.

```xml
<?xml version="1.0" encoding="utf-8"?>
<checkstyle version="4.3">
  <file name="Example.java">
    <error line="3" column="18" severity="warning" message="imported name `List` is never used" source="unused-import"/>
  </file>
</checkstyle>
```

### `--reporter=github`

Outputs [workflow
commands](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands#setting-an-error-message),
which GitHub shows as annotations on the affected lines.

```
::warning file=Example.java,line=3,endLine=3,col=18,endColumn=22,title=unused-import::Example.java:3:18: imported name `List` is never used

Found 1 warning and 0 errors.
Finished in 0ms on 1 file with 5 rules using 14 threads.
```

In GitHub Actions, Robusta uses this format unless `--reporter` selects another.

### `--reporter=gitlab`

Outputs a [GitLab Code
Quality](https://docs.gitlab.com/ci/testing/code_quality/#code-quality-report-format)
report.

```json
[
  {
    "description": "imported name `List` is never used",
    "check_name": "unused-import",
    "fingerprint": "d0ab5ebefa6c48ff",
    "severity": "major",
    "location": {
      "path": "Example.java",
      "lines": {
        "begin": 3,
        "end": 3
      }
    }
  }
]
```

### `--reporter=json`

Outputs the findings as one JSON document, in the layout of Oxlint's JSON
report.

```json
{
  "diagnostics": [
    {
      "message": "imported name `List` is never used",
      "code": "unused-import",
      "severity": "warning",
      "url": "https://robusta.rs/docs/guide/usage/linter/rules/unused-import",
      "help": "Remove the unused import.",
      "filename": "Example.java",
      "labels": [
        {
          "span": {
            "offset": 39,
            "length": 4,
            "line": 3,
            "column": 18
          }
        }
      ]
    }
  ],
  "number_of_files": 1,
  "number_of_rules": 5,
  "threads_count": 14,
  "start_time": 0.010287708
}
```

### `--reporter=junit`

Reports each finding as a test case in JUnit XML, so a CI system can list it with
the test results.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<testsuites name="Robusta" tests="1" failures="1" errors="0">
    <testsuite name="Example.java" tests="1" disabled="0" errors="0" failures="1">
        <testcase name="unused-import">
            <failure message="imported name `List` is never used">line 3, column 18, imported name `List` is never used</failure>
        </testcase>
    </testsuite>
</testsuites>
```

### `--reporter=sarif`

Outputs a [SARIF](https://sarifweb.azurewebsites.net/) 2.1.0 log, for
code-scanning platforms.

```json
{
  "version": "2.1.0",
  "$schema": "https://docs.oasis-open.org/sarif/sarif/v2.1.0/errata01/os/schemas/sarif-schema-2.1.0.json",
  "runs": [
    {
      "tool": {
        "driver": {
          "name": "robusta",
          "version": "0.3.0",
          "semanticVersion": "0.3.0",
          "informationUri": "https://robusta.rs",
          "rules": [
            {
              "id": "unused-import",
              "name": "unused-import",
              "shortDescription": {
                "text": "Reports single imports whose imported name is never referenced."
              },
              "fullDescription": {
                "text": "Reports a single type or single static import whose imported simple name\nis referenced nowhere in the compilation unit and offers a deletion,\nunsafe where the import holds a comment.\n\nA name used only in Javadoc, the documentation comment of a declaration\n(`{@link C}`, `@see`, `@throws`, …), counts as used, so its import is\nneither reported nor removed. On-demand and module imports need\nclass-path or module-graph resolution to decide, so this file-local rule\ndeliberately leaves them alone."
              },
              "help": {
                "text": "Reports single imports whose imported name is never referenced."
              },
              "helpUri": "https://robusta.rs/docs/guide/usage/linter/rules/unused-import",
              "properties": {
                "category": "correctness",
                "fix": "fixable_safe_fix_or_unsafe_fix"
              }
            }
          ]
        }
      },
      "artifacts": [
        {
          "location": {
            "uri": "Example.java"
          }
        }
      ],
      "results": [
        {
          "ruleId": "unused-import",
          "ruleIndex": 0,
          "level": "warning",
          "message": {
            "text": "imported name `List` is never used"
          },
          "locations": [
            {
              "physicalLocation": {
                "artifactLocation": {
                  "uri": "Example.java",
                  "index": 0
                },
                "region": {
                  "startLine": 3,
                  "startColumn": 18,
                  "endLine": 3,
                  "endColumn": 22
                }
              }
            }
          ]
        }
      ],
      "columnKind": "unicodeCodePoints"
    }
  ]
}
```

### `--reporter=stylish`

Outputs an aligned block per file, in the layout of ESLint's `stylish`
formatter.

```
Example.java
  3:18  warning  imported name `List` is never used  unused-import

✖ 1 problem (0 errors, 1 warning)
```

### `--reporter=unix`

Outputs one grep-friendly line per finding, followed by a problem count.

```
Example.java:3:18: imported name `List` is never used [Warning/unused-import]

1 problem
```
