const URL_DANS_LE_TEXTE = /https?:\/\/[^\s/]/i;
const TYPES_JS = new Set(["Line", "Block"]);

const commentairesJs = (source) => source.getAllComments().filter(({ type }) => TYPES_JS.has(type));

export default {
  meta: {
    type: "suggestion",
    docs: { description: "Interdit les commentaires, sauf ceux qui contiennent une URL." },
    schema: [],
    messages: {
      interdit:
        "Commentaire interdit : corrigez le code au lieu de l'expliquer " +
        "(nom plus clair, fonction extraite, test). Seul un commentaire contenant une URL est accepté."
    }
  },
  create(context) {
    const source = context.sourceCode;
    const verifier = (commentaire) => {
      if (URL_DANS_LE_TEXTE.test(source.getText(commentaire))) return;
      context.report({ loc: commentaire.loc, messageId: "interdit" });
    };
    return {
      "Program:exit"() {
        if (source.getAllComments) commentairesJs(source).forEach(verifier);
      },
      "StyleSheet:exit"() {
        source.comments.forEach(verifier);
      },
      Comment: verifier
    };
  }
};
