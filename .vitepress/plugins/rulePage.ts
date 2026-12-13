import type { Plugin } from "vite-plus";
import { fixMessage } from "../theme/components/utils/fixEmoji";
import version from "../../src/docs/guide/usage/linter/rules/version.data.js";

function parseFrontmatter(src: string): Record<string, string> {
  const match = src.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const result: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const value = line
      .slice(colonIdx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    result[key] = value;
  }
  return result;
}

function generateCodeGroup(frontmatter: Record<string, string>): string {
  const rule = frontmatter.rule;

  return [
    "To **enable** this rule using the config file or in the CLI, you can use:",
    "",
    "::: code-group",
    "",
    "```yaml [Config (robusta.yaml)]",
    "lint:",
    "  rules:",
    `    ${rule}: deny`,
    "```",
    "",
    "```bash [CLI]",
    `robusta lint --deny ${rule}`,
    "```",
    "",
    ":::",
  ].join("\n");
}

function generateHeader(frontmatter: Record<string, string>): string {
  const lines = [`# ${frontmatter.rule}`, "", `- Category: ${frontmatter.category}`];
  if (frontmatter.default === "true") {
    lines.push("- Turned on by default");
  }
  lines.push(`- Fix: ${fixMessage(frontmatter.fix)}`);
  return lines.join("\n");
}

function sourceUrl(frontmatter: Record<string, string>): string {
  if (!frontmatter.source) throw new Error(`No \`source\` found in ${frontmatter.rule}`);
  return `https://github.com/robusta-rs/robusta/blob/${version.load()}/${frontmatter.source}`;
}

const llmOnly = (tag: string, markdown: string) =>
  `${tag}\n\n<llm-only>\n\n${markdown}\n\n</llm-only>`;

// Rule pages render their header, "How to use" and references with Vue components,
// which LLM-friendly outputs cannot render.
// This runs before `vitepress-plugin-llms`, so both the page and those outputs see the result:
// - Replace `<RuleHowToUse />` with the config examples
// - Pass the rule's source URL to `<RuleReferences />`
// - Add the header and references as Markdown that only those outputs keep (`<llm-only>`)
export function rulePagePlugin(): Plugin {
  return {
    name: "robusta:rule-page",
    enforce: "pre",
    transform: {
      filter: { id: /\/docs\/guide\/usage\/linter\/rules\/.+\.md$/, code: "<RuleHowToUse />" },
      handler(code) {
        const frontmatter = parseFrontmatter(code);
        const source = sourceUrl(frontmatter);
        return code
          .replace("<RuleHeader />", (tag) => llmOnly(tag, generateHeader(frontmatter)))
          .replace("<RuleHowToUse />", generateCodeGroup(frontmatter))
          .replace(/^<RuleReferences \/>$/m, () =>
            llmOnly(`<RuleReferences source="${source}" />`, `- [Rule Source](${source})`),
          );
      },
    },
  };
}
