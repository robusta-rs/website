interface Fix {
  icon: string;
  title: string;
  message: string;
}

/** How the site shows each `fix` value that `rules.json` and the rule pages hold. */
export const fixes: Record<string, Fix> = {
  none: {
    icon: "",
    title: "No fix available",
    message: "No auto-fix is available for this rule.",
  },
  fixable_fix: {
    icon: "🛠️",
    title: "Has automatic fix",
    message: "An auto-fix is available for this rule.",
  },
  fixable_unsafe_fix: {
    icon: "⚠️ 🛠️",
    title: "Has unsafe fix",
    message: "An unsafe auto-fix is available for this rule.",
  },
  fixable_safe_fix_or_unsafe_fix: {
    icon: "🛠️ ⚠️ 🛠️",
    title: "Has safe or unsafe fix",
    message: "A safe and an unsafe auto-fix are available for this rule.",
  },
  conditional_fix: {
    icon: "🛠️",
    title: "Has automatic fix in some cases",
    message: "An auto-fix is available for some of the code this rule reports.",
  },
  conditional_unsafe_fix: {
    icon: "⚠️ 🛠️",
    title: "Has unsafe fix in some cases",
    message: "An unsafe auto-fix is available for some of the code this rule reports.",
  },
  conditional_safe_fix_or_unsafe_fix: {
    icon: "🛠️ ⚠️ 🛠️",
    title: "Has safe or unsafe fix in some cases",
    message: "A safe or an unsafe auto-fix is available for some of the code this rule reports.",
  },
};
