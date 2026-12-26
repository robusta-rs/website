import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";
import { groupIconMdPlugin, groupIconVitePlugin } from "vitepress-plugin-group-icons";
import { rulePagePlugin } from "./plugins/rulePage";
import { rulesLlmTablePlugin } from "./plugins/rulesLlmTable";
import llmstxt from "vitepress-plugin-llms";

const TITLE = "Robusta";
const DESCRIPTION = "Format and lint Java with one native executable.";

const usage = "/docs/guide/usage/";

export default defineConfig({
  title: TITLE,
  description: DESCRIPTION,
  srcDir: "src",
  outDir: "build",
  cleanUrls: true,
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    // Open Graph
    ["meta", { property: "og:site_name", content: TITLE }],
  ],
  transformPageData(pageData) {
    pageData.frontmatter.head ??= [];

    const title = pageData.frontmatter.title || pageData.title;
    const description = pageData.frontmatter.description || pageData.description || DESCRIPTION;

    if (title) {
      pageData.frontmatter.head.push(["meta", { property: "og:title", content: title }]);
    }
    pageData.frontmatter.head.push(["meta", { property: "og:description", content: description }]);
  },
  markdown: {
    theme: { light: "gruvbox-light-medium", dark: "gruvbox-dark-medium" },
    config(md) {
      md.use(groupIconMdPlugin);
    },
  },
  themeConfig: {
    logo: { light: "/robusta-dark.svg", dark: "/robusta-light.svg", alt: "Robusta" },
    siteTitle: false,
    nav: [
      { text: "Guide", link: "/docs/guide/introduction" },
      {
        text: "Tools",
        items: [
          { text: "Linter", link: `${usage}linter` },
          { text: "Formatter", link: `${usage}formatter` },
        ],
      },
      {
        text: "Resources",
        items: [
          { text: "Releases", link: "https://github.com/robusta-rs/robusta/releases" },
          { text: "Website GitHub", link: "https://github.com/robusta-rs/website" },
        ],
      },
    ],
    sidebar: [
      {
        text: "Introduction",
        collapsed: false,
        items: [
          { text: "What is Robusta?", link: "/docs/guide/what-is-robusta" },
          { text: "Getting Started", link: "/docs/guide/introduction" },
        ],
      },
      {
        text: "Setup",
        collapsed: false,
        items: [
          { text: "Quickstart", link: `${usage}quickstart` },
          { text: "Configuration", link: `${usage}config` },
          { text: "Coding agents", link: `${usage}coding-agents` },
          { text: "Nested configs", link: `${usage}nested-config` },
          { text: "Gradle", link: `${usage}gradle` },
          { text: "Maven", link: `${usage}maven` },
          { text: "CI & other setup", link: `${usage}ci` },
          { text: "Ignore files", link: `${usage}ignore-files` },
          { text: "Output formats", link: `${usage}output-formats` },
        ],
      },
      {
        text: "Linter",
        collapsed: true,
        link: `${usage}linter`,
        items: [
          { text: "Overview", link: `${usage}linter` },
          {
            text: "Features",
            items: [
              { text: "Automatic fixes", link: `${usage}linter/automatic-fixes` },
              { text: "Inline suppressions", link: `${usage}linter/ignore-comments` },
              { text: "Suppression baseline", link: `${usage}linter/baseline` },
            ],
          },
          {
            text: "Reference",
            items: [
              { text: "Rules reference", link: `${usage}linter/rules` },
              { text: "CLI reference", link: `${usage}linter/cli` },
              { text: "Config file reference", link: `${usage}linter/config-file-reference` },
            ],
          },
        ],
      },
      {
        text: "Formatter",
        collapsed: true,
        link: `${usage}formatter`,
        items: [
          { text: "Overview", link: `${usage}formatter` },
          {
            text: "Features",
            items: [{ text: "Sorting", link: `${usage}formatter/sorting` }],
          },
          {
            text: "Reference",
            items: [
              { text: "CLI reference", link: `${usage}formatter/cli` },
              {
                text: "Configuration file reference",
                link: `${usage}formatter/config-file-reference`,
              },
            ],
          },
        ],
      },
    ],
    search: {
      provider: "local",
      options: {
        async _render(src, env, md) {
          const html = await md.renderAsync(src, env);
          // Filter out pages with `search: false` in the frontmatter.
          if (env.frontmatter?.search === false) {
            return "";
          }

          // Always prefer `frontmatter.title` as the H1 in the search index when set,
          // so the breadcrumb reflects the canonical page title (including product context).
          if (env.frontmatter?.title) {
            const title = (env.frontmatter as any).title;
            // Pages without a markdown H1 (e.g., auto-generated rule pages): inject one.
            if (!env.title) {
              return (await md.renderAsync(`# ${title}`)) + html;
            }
            // Pages with their own H1: replace it in the indexed source so the
            // search section title comes from frontmatter.title.
            const prepared = src.replace(/^# .+$/m, `# ${title}`);
            return await md.renderAsync(prepared, env);
          }
          return html;
        },
      },
    },
    socialLinks: [{ icon: "github", link: "https://github.com/robusta-rs/robusta" }],
    footer: {
      copyright: `© ${new Date().getFullYear()} Thomas Ropke`,
    },
    outline: {
      level: [2, 3],
    },
    editLink: {
      pattern({ filePath, frontmatter }) {
        // Auto-generated rule pages should link to the Rust source in the robusta repo
        if (frontmatter.source) {
          return `https://github.com/robusta-rs/robusta/edit/main/${frontmatter.source}`;
        }

        return `https://github.com/robusta-rs/website/edit/main/src/${filePath}`;
      },
      text: "Suggest changes to this page",
    },
  },
  vite: {
    publicDir: resolve(dirname(fileURLToPath(import.meta.url)), "../public"),
    plugins: [
      groupIconVitePlugin(),
      rulesLlmTablePlugin(),
      rulePagePlugin(),
      llmstxt({
        details:
          "Each Robusta rule is documented at `/docs/guide/usage/linter/rules/{rule}.md`, e.g. `/docs/guide/usage/linter/rules/unused-import.md` for `unused-import`.",
        ignoreFilesPerOutput: {
          // Rule pages are reachable by the URL pattern in `details`,
          // and `generated-*.md` are only partials included by other pages
          llmsTxt: ["docs/guide/usage/linter/rules/**", "**/generated-*.md"],
        },
      }),
    ],
    resolve: {
      alias: [
        {
          find: "@data",
          replacement: resolve(dirname(fileURLToPath(import.meta.url)), "data"),
        },
      ],
    },
  },
});
