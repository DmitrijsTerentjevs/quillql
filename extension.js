// Highlights ```typeql / ```tql fences in the built-in Markdown preview.
// The preview uses highlight.js (not TextMate), so we emit hljs-* classes
// that every VS Code theme already styles.

const STAGE = 'define|redefine|undefine|match|fetch|insert|put|update|delete|select|sort|offset|limit|reduce|groupby|with|given|require|distinct|asc|desc|try|or|not|end';
const SCHEMA = 'sub!?|owns|plays|relates|links|has|isa!?|is|as|alias|value|fun|from|in|return|let|of|like|contains|label|iid|first|last|check';
const KIND = 'entity|relation|attribute|role';
const VTYPE = 'boolean|integer|double|decimal|string|datetime-tz|datetime|date|duration|struct';
const BUILTIN = 'count|sum|max|min|mean|median|std|list|abs|ceil|floor|round|len';

const W = (words) => `(?<![\\w$-])(?:${words})(?![\\w-])`;

// Order matters: first alternative that matches at a position wins.
const RULES = [
  ['hljs-comment', '#.*'],
  ['hljs-string', '"(?:[^"\\\\]|\\\\.)*"?|\'(?:[^\'\\\\]|\\\\.)*\'?'],
  ['hljs-meta', '@[A-Za-z_][\\w-]*'],
  ['hljs-variable', '\\$[A-Za-z_][\\w-]*|\\$_'],
  ['hljs-number', '\\b\\d{4}-\\d{2}-\\d{2}(?:T\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d+)?)?(?:Z|[+-]\\d{2}:?\\d{2})?)?\\b'],
  ['hljs-number', '[+-]?\\d+(?:\\.\\d+)?(?:dec\\b|(?:[eE][+-]?\\d+)?\\b)'],
  ['hljs-keyword', W(STAGE)],
  ['hljs-keyword', W(SCHEMA)],
  ['hljs-keyword', W(KIND)],
  ['hljs-type', W(VTYPE)],
  ['hljs-literal', W('true|false')],
  ['hljs-built_in', `(?<![\\w$-])(?:${BUILTIN})(?=\\s*\\()`],
];

const TOKEN_RE = new RegExp(RULES.map(([, p]) => `(${p})`).join('|'), 'gy');
const CLASSES = RULES.map(([c]) => c);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function highlight(code) {
  let out = '';
  let last = 0;
  const re = new RegExp(TOKEN_RE.source, 'g');
  let m;
  while ((m = re.exec(code)) !== null) {
    if (m[0] === '') { re.lastIndex++; continue; }
    const idx = m.findIndex((g, i) => i > 0 && g !== undefined) - 1;
    out += esc(code.slice(last, m.index)) + `<span class="${CLASSES[idx]}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(code.slice(last));
}

function activate() {
  return {
    extendMarkdownIt(md) {
      const prev = md.options.highlight;
      md.set({
        highlight: (code, lang, attrs) => {
          if (lang && /^(typeql|tql)$/i.test(lang.trim())) {
            return `<pre class="hljs"><code><div>${highlight(code)}</div></code></pre>`;
          }
          return prev ? prev(code, lang, attrs) : '';
        },
      });
      return md;
    },
  };
}

function deactivate() {}

module.exports = { activate, deactivate, highlight };
