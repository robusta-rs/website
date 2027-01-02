---
title: "LSP config reference | Linter and Formatter"
description: Options for the Robusta language server, which an editor sets for each workspace folder.
---

# LSP config reference

::: info
These are the options of the language server itself, `robusta lsp`.
[Editor setup](./editors) shows how to start it from an editor.
:::

These options can be defined for each workspace folder separately. An option that
is missing or invalid has its default, and so does every option for a file
outside the workspace folders.

They can be sent by the client in `initialize` or
`workspace/didChangeConfiguration` requests. If a request has none and the client
supports `workspace/configuration`, the server requests the section
`robusta_language_server` for each workspace folder.

The dot in `format.enable` and `lint.enable` is part of the option's name:
`{ "format.enable": false }`.

Example of `initialize` request:

```json
{
  "processId": 123,
  "rootUri": null,
  "workspaceFolders": [{ "uri": "file:///home/user/project", "name": "project" }],
  "capabilities": {},
  "initializationOptions": [
    {
      "workspaceUri": "file:///home/user/project",
      "options": {
        "unusedSuppressions": "deny",
        "fixKind": "safe"
      }
    }
  ]
}
```

Example of `workspace/didChangeConfiguration` request:

```json
{
  "settings": [
    {
      "workspaceUri": "file:///home/user/project",
      "options": {
        "unusedSuppressions": "deny",
        "disableNestedConfig": true
      }
    }
  ]
}
```

## configPath

type: `string`

Path to the configuration file, relative to the workspace folder. Similar to the
`--config` CLI option. If set, it turns off [nested configs](./nested-config). An
empty string is treated as unset.

## disableNestedConfig

type: `boolean`

Use the workspace folder's configuration for every file in it. Similar to the
`--no-nested-config` CLI option. Default: `false`.

## fixKind

type: `"none" | "safe" | "unsafe"`

What kind of [fixes](./linter/automatic-fixes) to offer: none, only safe ones, or
safe and unsafe ones. The action that silences a finding is offered either way.
Default: `"unsafe"`.

## format.enable

type: `boolean`

Whether to format files. With `false`, the server only lints. Default: `true`.

## lint.enable

type: `boolean`

Whether to lint files. With `false`, the server only formats. Default: `true`.

## rulesCustomization

type: `Record<string, object>`

Changes how the editor shows and fixes the findings of single rules. It does not
turn on a rule that `robusta.yaml` leaves off. Example of showing
`unused-import` as a hint and leaving it out of the actions that apply every fix:

```json
{
  "rulesCustomization": {
    "unused-import": {
      "severity": "hint",
      "autofix": false
    }
  }
}
```

### rulesCustomization.\<rule>.autofix

type: `boolean`

Whether the actions that apply every fix in a file include the rule. Default:
`true`.

### rulesCustomization.\<rule>.severity

type: `"off" | "hint" | "info" | "warn" | "error"`

The severity to show the rule's findings with. `"off"` hides them, and their
fixes with them. An error that the [suppression baseline](./linter/baseline)
allows still shows as information, unless this is `"off"`. Default: the severity
from `robusta.yaml`.

## run

type: `"onType" | "onSave"`

Whether to lint after each change or after each save. This option only applies to
editors that do not request diagnostics themselves with `textDocument/diagnostic`.
Default: `"onType"`.

## unusedSuppressions

type: `"allow" | "warn" | "deny"`

How to report [unused suppressions](./linter/ignore-comments#report-unused-suppressions).
Default: `lint.options.report-unused-suppressions` from `robusta.yaml`.
