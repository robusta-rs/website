---
title: "Rules | Linter"
description: All Robusta linter rules, with their category, default status, and fix availability.
editLink: false
---

# Rules

- Total number of rules: {{ rulesCount }}
- Rules turned on by default: {{ defaultCount }}
- Rules with fixes available: {{ fixableCount }}

::: details Rule categories

Categories group rules by intent and can be enabled together in configuration. See [Enable groups of rules with categories](/docs/guide/usage/config#enable-groups-of-rules-with-categories) for details.

:::

::: details Legend for 'Fixable?' column

- 🛠️: an auto-fix is available for this rule
- ⚠️🛠️: an unsafe auto-fix is available for this rule

:::

---

<RulesTable />
