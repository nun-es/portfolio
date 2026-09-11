import english from "../../assets/js/locales/en.js";

function translate(source) {
  const key = source.trim().replace(/\s+/g, " ");
  let translated = english[key];
  const numbered = key.match(/^(\d+\s*\/\s*)(.+)$/);
  if (!translated && numbered && english[numbered[2]]) {
    translated = numbered[1] + english[numbered[2]];
  }
  if (!translated) return source;
  return source.match(/^\s*/)[0] + translated + source.match(/\s*$/)[0];
}

export function englishHtml(html) {
  return html
    .replace('<html lang="pt-BR">', '<html lang="en" data-static-language="en">')
    .replace('content="pt_BR"', 'content="en_US"')
    .replace(/>([^<>]+)</g, (_match, source) => `>${translate(source)}<`)
    .replace(
      /\b(aria-label|alt|title|content)="([^"]*)"/g,
      (_match, name, source) => `${name}="${translate(source)}"`,
    );
}
