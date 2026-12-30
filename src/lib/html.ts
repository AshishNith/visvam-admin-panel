/** Markup that is already safe to write into a page. Only `html` makes one. */
class SafeHtml {
  constructor(readonly markup: string) {}
  toString() {
    return this.markup;
  }
}

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const toMarkup = (value: unknown): string => {
  if (value instanceof SafeHtml) return value.markup;
  if (Array.isArray(value)) return value.map(toMarkup).join("");
  return String(value ?? "").replace(/[&<>"']/g, (char) => ESCAPES[char]);
};

/**
 * Tagged template for building a printable page as a string. Every `${value}` is
 * escaped, so a customer's name or address can only ever show up as text — never
 * run as code in the admin's browser. Nested html`…` pieces, and arrays of them,
 * are kept as markup.
 */
export const html = (strings: TemplateStringsArray, ...values: unknown[]): SafeHtml =>
  new SafeHtml(strings.reduce((out, part, i) => out + toMarkup(values[i - 1]) + part));
