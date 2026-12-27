const BLOCS = /(<(script|style)(?=[\s>])[^>]*>)([\s\S]*?)<\/\2>/gi;
const COMMENTAIRES_HTML_HORS_BLOCS = /(<(script|style)(?=[\s>])[^>]*>[\s\S]*?<\/\2>)|<!--[\s\S]*?-->/gi;
const DONNEES_JSON = /\btype="application\/(ld\+)?json"/i;
const EXTENSIONS = { script: "js", style: "css" };

const enBlanc = (texte) => texte.replace(/[^\n]/g, " ");
const sansCommentairesHtml = (html) =>
  html.replace(COMMENTAIRES_HTML_HORS_BLOCS, (trouve, bloc) => bloc ?? enBlanc(trouve));

const decalageAvant = (html, index) => {
  const lignes = html.slice(0, index).split("\n");
  return "\n".repeat(lignes.length - 1) + " ".repeat(lignes.at(-1).length);
};

export default {
  meta: { name: "blocs-html", version: "1.0.0" },
  supportsAutofix: false,
  preprocess(html) {
    const blocs = [...sansCommentairesHtml(html).matchAll(BLOCS)]
      .filter(([, balise]) => !DONNEES_JSON.test(balise))
      .map((m, rang) => ({
        text: decalageAvant(html, m.index + m[1].length) + m[3],
        filename: `${rang}.${EXTENSIONS[m[2].toLowerCase()]}`
      }));
    return [html, ...blocs];
  },
  postprocess: (messagesParBloc) => messagesParBloc.flat()
};
