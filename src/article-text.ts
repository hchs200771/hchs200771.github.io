// Strip markup while keeping visible prose, including link labels and inline code.
export function articleText(body: string) {
  return body
    .replace(/^\uFEFF/, '')
    .replace(/^(---|\+\+\+)[ \t]*\r?\n(?:[^\n]*\n)*?\1[ \t]*(?:\r?\n|$)/, '')
    .replace(/^[ \t]*(`{3,}|~{3,})[^\r\n]*\r?\n[\s\S]*?(?:^[ \t]*\1[`~]*[ \t]*(?:\r?\n|$)|(?![\s\S]))/gm, ' ')
    .replace(/^[ \t]*import[ \t]+(?:(?:[\w$*, \t]+(?:\{[^}]*\})?|\{[^}]*\})\s+from[ \t]+)?(['"])[^\r\n]*?\1[ \t]*;?[ \t]*$/gm, ' ')
    .replace(/^[ \t]*export[ \t]+(?:default|const|let|var|function|class|\*|\{)[^\r\n]*/gm, ' ')
    .replace(/<!--[^]*?-->|\{\/\*[^]*?\*\/\}|<\/?[a-zA-Z][\w.:-]*(?:\s+(?:[^<>"']|"[^"]*"|'[^']*')*?)?\s*\/?>/g, ' ')
    .replace(/^[ \t]*\[[^\]\n]+\]:[^\n]*/gm, ' ')
    .replace(/\[([^\]\n]*)\]\((?:[^()\n]|\([^()\n]*\))*\)|\[([^\]\n]*)\]\[[^\]\n]*\]/g,
      (_, inlineLabel, referenceLabel) => inlineLabel ?? referenceLabel)
    .replace(/(?:[a-z][a-z\d+.-]*:\/\/|mailto:|\bwww\.)[^\s<>()）。，；！？\]}`]+/gi, ' ')
    .replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, ' ')
    .replace(/\[([ xX])\](?=\s)/g, ' ')
    .replace(/[*_`~]/g, '');
}

export function countArticleText(text: string) {
  const cjk = (text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu) ?? []).length;
  const latin = (text.match(/\p{Script=Latin}[\p{Script=Latin}\p{M}]*(?:['’\-]\p{Script=Latin}[\p{Script=Latin}\p{M}]*)*/gu) ?? []).length;
  return { cjk, latin };
}
