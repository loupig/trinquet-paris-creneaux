import assert from "node:assert/strict";
import { test } from "node:test";
import { ESLint } from "eslint";

const eslint = new ESLint({ applySuppressions: false });
const constats = async (code, filePath) => {
  const [{ messages }] = await eslint.lintText(code, { filePath });
  return messages;
};
const positions = async (code, filePath) =>
  (await constats(code, filePath)).map(({ ruleId, line, column }) => `${ruleId} ${line}:${column}`);
const REGLE = "maison/aucun-commentaire";

test("le message demande de corriger le code plutôt que de l'expliquer", async () => {
  const [constat] = await constats("// on ajoute un\nx + 1;", "a.mjs");
  assert.match(constat.message, /corrigez le code au lieu de l'expliquer/);
});

test("JavaScript : commentaires de ligne et de bloc refusés", async () => {
  assert.deepEqual(await positions("// a\nf(); /* b */", "a.mjs"), [`${REGLE} 1:1`, `${REGLE} 2:6`]);
});

test("une URL autorise le commentaire, dans chaque langage", async () => {
  const url = "https://bugs.webkit.org/1";
  assert.deepEqual(await positions(`// voir ${url}\n/* ${url} */`, "a.mjs"), []);
  assert.deepEqual(await positions(`a { color: red; /* ${url} */ }`, "a.css"), []);
  assert.deepEqual(
    await positions(`<!-- ${url} --><style>/* ${url} */</style><script>// ${url}\n</script>`, "a.html"),
    []
  );
});

test("un protocole seul n'est pas une URL", async () => {
  assert.equal((await positions("// commence par https://", "a.mjs")).length, 1);
});

test("une URL n'autorise que son propre commentaire", async () => {
  assert.deepEqual(await positions("// a\n// https://exemple.fr", "a.mjs"), [`${REGLE} 1:1`]);
});

test("page HTML : balisage, style et script contrôlés à leur vraie position", async () => {
  const page = "<!-- a -->\n<style>\n  /* b */\n</style>\n<p>x</p><script>/* c */\n// d\n</script>";
  assert.deepEqual((await positions(page, "a.html")).sort(), [
    `${REGLE} 1:1`,
    `${REGLE} 3:3`,
    `${REGLE} 5:17`,
    `${REGLE} 6:1`
  ]);
});

test("une chaîne qui ressemble à un commentaire est acceptée", async () => {
  assert.deepEqual(await positions('f("// a", "/* b */", `<!-- c -->`);', "a.mjs"), []);
});

test("eslint-disable ne contourne pas la règle", async () => {
  const trouves = await positions("/* eslint-disable */\n// a", "a.mjs");
  assert.deepEqual(trouves.filter((p) => p.startsWith(REGLE)), [`${REGLE} 1:1`, `${REGLE} 2:1`]);
});
