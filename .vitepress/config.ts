import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type HeadConfig } from "vitepress";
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
    ["meta", { property: "og:site_name", content: TITLE }],
  ],
  transformPageData({ title, description, frontmatter }) {
    const preview: HeadConfig[] = [
      ["meta", { property: "og:description", content: description || DESCRIPTION }],
    ];
    if (title) preview.unshift(["meta", { property: "og:title", content: title }]);
    return { frontmatter: { ...frontmatter, head: [...(frontmatter.head ?? []), ...preview] } };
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
          { text: "Editor setup", link: `${usage}editors` },
          { text: "Nested configs", link: `${usage}nested-config` },
          { text: "Gradle", link: `${usage}gradle` },
          { text: "Maven", link: `${usage}maven` },
          { text: "CI & other setup", link: `${usage}ci` },
          { text: "Ignore files", link: `${usage}ignore-files` },
          { text: "Output formats", link: `${usage}output-formats` },
          { text: "CLI reference", link: `${usage}cli` },
          { text: "Configuration file reference", link: `${usage}config-file-reference` },
          { text: "LSP config reference", link: `${usage}lsp-config-reference` },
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
            items: [{ text: "Rules reference", link: `${usage}linter/rules` }],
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
        ],
      },
    ],
    search: {
      provider: "local",
      options: {
        // Results show the frontmatter title, which names the tool a page is about; the page's own
        // heading leaves that out, and a rule page has none in its source.
        async _render(source, env, md) {
          const html = await md.renderAsync(source, env);
          if (env.frontmatter?.search === false) return "";
          const title = env.frontmatter?.title as string | undefined;
          if (!title) return html;
          const heading = await md.renderAsync(`# ${title}`, { ...env });
          return heading + html.replace(/<h1.*?<\/h1>/s, "");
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
        // A rule page is generated from the rule's documentation comment, so it is edited there.
        return frontmatter.source
          ? `https://github.com/robusta-rs/robusta/edit/main/${frontmatter.source}`
          : `https://github.com/robusta-rs/website/edit/main/src/${filePath}`;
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
          "The page of a rule is `/docs/guide/usage/linter/rules/{rule}.md`, such as `/docs/guide/usage/linter/rules/unused-import.md` for `unused-import`.",
        // Rule pages are covered by the sentence above, and other pages include the partials.
        ignoreFilesPerOutput: {
          llmsTxt: ["docs/guide/usage/linter/rules/*", "docs/guide/usage/generated-*.md"],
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
