import css from "@eslint/css";
import * as parseurHtml from "@html-eslint/parser";
import aucunCommentaire from "./lint/aucun-commentaire.mjs";
import blocsHtml from "./lint/blocs-html.mjs";

const maison = { rules: { "aucun-commentaire": aucunCommentaire }, processors: { "blocs-html": blocsHtml } };

export default [
  { ignores: ["playwright-report/", "test-results/", "apps-script/", ".claude/", ".gstack/"] },
  {
    files: ["**/*.js", "**/*.mjs", "**/*.html", "**/*.css"],
    plugins: { maison, css },
    linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: "off" },
    rules: { "maison/aucun-commentaire": "error" }
  },
  { files: ["**/*.js"], languageOptions: { sourceType: "script" } },
  { files: ["**/*.html"], processor: "maison/blocs-html", languageOptions: { parser: parseurHtml } },
  { files: ["**/*.css"], language: "css/css", languageOptions: { tolerant: true } }
];
