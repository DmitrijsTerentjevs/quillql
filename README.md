# TypeQL Syntax Highlighter

Syntax highlighting for [TypeDB](https://typedb.com) 3.x TypeQL in VS Code.

- Files: `.tql`, `.typeql`
- Highlights stages (`match`, `fetch`, `reduce`, ...), schema keywords (`sub`, `owns`, `relates`, ...), `$variables`, type labels, `rel:role` scopes, annotations (`@key`, `@card(0..1)`), value types, numbers, datetimes, durations, strings and `fetch` object keys.
- Editor support: `#` line comments, bracket matching and auto-closing.

Not covered: TypeDB 2.x syntax, semantic highlighting, language server features.

## Development

    npm install
    npm test            # grammar snapshot tests
    npm run test:update # regenerate snapshots after a grammar change
    npm run package     # build a .vsix

Open the folder in VS Code and press F5 to launch an Extension Development Host.
