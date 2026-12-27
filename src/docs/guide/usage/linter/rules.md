---
title: "Rules | Linter"
description: Every lint rule of Robusta, with its category, whether it is on by default, and the kinds of fix it has.
editLink: false
---

# Rules

- Rules: {{ rulesCount }}
- On by default: {{ defaultCount }}
- With a fix: {{ fixableCount }}

::: details Rule categories

A rule's category says what kind of code it reports. [Enable groups of rules with categories](/docs/guide/usage/config#enable-groups-of-rules-with-categories) describes each category and shows how to set the severity of all its rules at once.

:::

::: details Icons in the 'Fixable?' column

- 🛠️: the rule has a safe fix
- ⚠️🛠️: the rule has an unsafe fix

:::

---

<RulesTable />
