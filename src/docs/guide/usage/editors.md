---
title: "Setup editors | Linter and Formatter"
description: Format and lint Java files in an editor with the Robusta language server.
outline: 2
---

# Setup editors

`robusta lsp` is a language server for editors. It reports lint findings while
you type, offers to fix or silence them, and formats files. It reads the same
`robusta.yaml` as the command line.

The editor starts the server itself, so the
[native executable](./quickstart#install) must be on your `PATH`. The Gradle and
Maven plugins do not put it there.

## Supported editors

Robusta has no editor extensions of its own. Use an editor that can start a
language server from a command:

- [Neovim](#neovim)
- [Other editors](#other-editors)

## Neovim

In Neovim 0.11 or later, describe the server in `lsp/robusta.lua` in your
configuration directory:

```lua [~/.config/nvim/lsp/robusta.lua]
return {
  cmd = { "robusta", "lsp" },
  filetypes = { "java" },
  root_markers = { ".git" },
}
```

Then turn it on:

```lua [~/.config/nvim/init.lua]
vim.lsp.enable("robusta")
```

`vim.lsp.buf.format()` formats the file, and `vim.lsp.buf.code_action()` offers
the fixes for the finding under the cursor.

Set [options](./lsp-config-reference) under `settings.robusta_language_server`:

```lua [~/.config/nvim/lsp/robusta.lua]
return {
  cmd = { "robusta", "lsp" },
  filetypes = { "java" },
  root_markers = { ".git" },
  settings = {
    robusta_language_server = {
      fixKind = "safe",
    },
  },
}
```

## Other editors

For editors with LSP support, such as Emacs, Helix, and Sublime Text, use
`robusta lsp` as the language server for Java files. To configure it, refer to
the [LSP config reference](./lsp-config-reference).

- Open the root directory of your build as the workspace folder. The server
  looks for the [suppression baseline](./linter/baseline) there, as the Gradle
  and Maven plugins do.
- To apply the safe fixes when you save a file, have the editor run the
  `source.fixAll.robusta` code action.

An editor without LSP support can pipe a file through the formatter instead:

```sh
cat Example.java | robusta format --fix --stdin-filepath src/main/java/Example.java
```

## Reference

- [robusta_language_server](https://github.com/robusta-rs/robusta/tree/main/crates/robusta_language_server)
- [LSP config reference](./lsp-config-reference)
