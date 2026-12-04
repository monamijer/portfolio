import js from "@eslint/js";

const browser = Object.fromEntries(
  [
    "window",
    "document",
    "navigator",
    "location",
    "history",
    "localStorage",
    "sessionStorage",
    "console",
    "fetch",
    "FormData",
    "URL",
    "URLSearchParams",
    "setTimeout",
    "clearTimeout",
    "setInterval",
    "clearInterval",
    "requestAnimationFrame",
    "cancelAnimationFrame",
    "IntersectionObserver",
    "MutationObserver",
    "ResizeObserver",
    "CustomEvent",
    "Event",
    "HTMLElement",
    "Image",
    "matchMedia",
    "getComputedStyle",
    "AbortController",
    "Intl",
    "performance",
    "queueMicrotask",
    "structuredClone",
    "alert",
    "scrollTo",
  ].map((name) => [name, "readonly"]),
);

export default [
  { ignores: ["dist/**", "node_modules/**"] },
  js.configs.recommended,
  {
    files: ["js/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: browser,
    },
    rules: { "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }] },
  },
];
