---
'vscode-sanity': patch
---

Updates the dependencies bundled into the extension. GROQ hovers and query parameter suggestions use `groq-js` 2.0.4, which matches `path()` globs by whole segments. The language server moves to `vscode-languageserver` 11.0.2, with `vscode-languageserver-protocol` 3.18.7 and `vscode-jsonrpc` 10.0.2. Execute GROQ query uses `@sanity/client` 8.18.0, and `tsconfig.json` lookups use `get-tsconfig` 4.14.8. There are no intended changes to hovers, diagnostics or formatting.
