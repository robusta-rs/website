import type { Plugin } from "vitepress";
import rules from "../data/rules.json";
import { fixes } from "../theme/components/utils/fixEmoji";
import { perReader } from "./rulePage";

const counts: Record<string, number> = {
  rulesCount: rules.length,
  defaultCount: rules.filter((rule) => rule.default).length,
  fixableCount: rules.filter((rule) => rule.fix !== "none").length,
};

/** Fills in the counts of the rules page, and writes its table out for the page's Markdown copy. */
export function rulesLlmTablePlugin(): Plugin {
  return {
    name: "robusta:rules-llm-table",
    enforce: "pre",
    transform(code, id) {
      if (!id.endsWith("/usage/linter/rules.md")) return;

      return code
        .replace(/\{\{ (\w+) \}\}/g, (_, name: string) => String(counts[name]))
        .replace("<RulesTable />", () => perReader("<RulesTable />", markdownTable()));
    },
  };
}

function markdownTable(): string {
  const rows = rules.map(({ value, category, default: isDefault, fix, version }) => [
    `[${value}](/docs/guide/usage/linter/rules/${value}.md)`,
    category,
    isDefault ? "✅" : "",
    fixes[fix].icon,
    version,
  ]);
  return [["Rule", "Category", "Default", "Fixable?", "Version"], Array(5).fill("---"), ...rows]
    .map((cells) => `| ${cells.join(" | ")} |`)
    .join("\n");
}
