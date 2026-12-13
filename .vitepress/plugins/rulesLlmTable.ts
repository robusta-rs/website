import type { Plugin } from "vite-plus";
import rules from "../data/rules.json" with { type: "json" };
import fixEmoji, { hasFix } from "../theme/components/utils/fixEmoji";

// `rules.md` lists rules with the Vue `<RulesTable />`, which LLM-friendly outputs cannot render.
// This runs before `vitepress-plugin-llms`, so both the page and those outputs see the result:
// - Fill the counts in `rules.md` with numbers
// - Append a static table that only those outputs keep (`<llm-only>`)
export function rulesLlmTablePlugin(): Plugin {
  return {
    name: "robusta:rules-llm-table",
    enforce: "pre",
    transform: {
      filter: { id: /\/docs\/guide\/usage\/linter\/rules\.md$/ },
      handler(code) {
        const table = [
          "| Rule | Category | Default | Fixable? |",
          "| --- | --- | --- | --- |",
          ...rules.map(
            (r) =>
              `| [${r.value}](/docs/guide/usage/linter/rules/${r.value}.md) | ${r.category} | ${r.default ? "✅" : ""} | ${fixEmoji(r.fix)} |`,
          ),
        ];

        return (
          code
            .replace("{{ rulesCount }}", String(rules.length))
            .replace("{{ defaultCount }}", String(rules.filter((r) => r.default).length))
            .replace("{{ fixableCount }}", String(rules.filter((r) => hasFix(r.fix)).length)) +
          `\n<llm-only>\n\n${table.join("\n")}\n\n</llm-only>\n`
        );
      },
    },
  };
}
