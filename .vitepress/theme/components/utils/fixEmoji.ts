const fixEmoji = (fix: string) => {
  switch (fix) {
    case "fixable_fix":
    case "conditional_fix":
      return "🛠️";
    case "fixable_unsafe_fix":
    case "conditional_unsafe_fix":
      return "⚠️ 🛠️";
    case "fixable_safe_fix_or_unsafe_fix":
    case "conditional_safe_fix_or_unsafe_fix":
      return "🛠️ ⚠️ 🛠️";
    case "none":
    default:
      return "";
  }
};

export const hasFix = (fix: string) => fix !== "none";

export const fixMessage = (fix: string | undefined) => {
  const f = fix ?? "none";

  if (f === "none") {
    return "No auto-fix is available for this rule.";
  }

  // Parse tokens after the prefix (e.g., "fixable_safe_fix_or_unsafe_fix")
  const tokens = f.split("_");
  const prefix = tokens[0];
  const rest = tokens.slice(1);
  const isConditional = prefix === "conditional";
  const isUnsafe = rest.includes("unsafe");
  const isSafe = rest.includes("safe");

  let message = "auto-fix is available for this rule";
  if (isSafe && isUnsafe) {
    message = "safe and an unsafe auto-fix are available for this rule";
  } else if (isUnsafe) {
    message = "unsafe auto-fix is available for this rule";
  }

  // Article selection
  const first = message.trim().charAt(0).toLowerCase();
  const article = ["a", "e", "i", "o", "u"].includes(first) ? "An" : "A";

  if (isConditional) {
    message += " for some violations";
  }

  return `${article} ${message}.`;
};

export default fixEmoji;
