import type { Plugin } from "vitepress";
import version from "../../src/docs/guide/usage/linter/rules/version.data.js";
import { fixes } from "../theme/components/utils/fixEmoji";

/**
 * Fills in the components of a generated rule page. The Markdown copy of the page keeps no
 * components, so the header and the source link are written out for it.
 */
export function rulePagePlugin(): Plugin {
  return {
    name: "robusta:rule-page",
    enforce: "pre",
    transform(code, id) {
      if (!/\/linter\/rules\/[^/]+\.md$/.test(id)) return;

      const field = (name: string): string =>
        JSON.parse(code.match(new RegExp(`^${name}: (.+)$`, "m"))![1]);
      const rule = field("rule");
      const source = `https://github.com/robusta-rs/robusta/blob/${version.load()}/${field("source")}`;

      return code
        .replace("<RuleHeader />", () =>
          perReader(
            "<RuleHeader />",
            [
              `# ${rule}\n`,
              `- Category: ${field("category")}`,
              ...(field("default") ? ["- Turned on by default"] : []),
              `- Fix: ${fixes[field("fix")].message}`,
            ].join("\n"),
          ),
        )
        .replace("<RuleHowToUse />", () => howToUse(rule))
        .replace("<RuleReferences />", () =>
          perReader(`<RuleReferences source="${source}" />`, `- [Rule Source](${source})`),
        );
    },
  };
}

/** Puts `page` on the website and `markdown` in the copies for language models. */
export function perReader(page: string, markdown: string): string {
  return [page, "<llm-only>", markdown, "</llm-only>"].join("\n\n");
}

function howToUse(rule: string): string {
  return `
Turn the rule on in \`robusta.yaml\` or for a single run:

::: code-group

\`\`\`yaml [robusta.yaml]
lint:
  rules:
    ${rule}: deny
\`\`\`

\`\`\`sh [Command line]
robusta lint --deny ${rule}
\`\`\`

:::
`;
}
