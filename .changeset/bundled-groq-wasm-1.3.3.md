---
'vscode-sanity': patch
---

Updates the dependencies bundled into the extension. GROQ linting and formatting use `@sanity-labs/groq-wasm` 1.3.3 (`@sanity-labs/groq-lsp` 1.4.9), which updates the Rust crates it is built from, and the language client uses `minimatch` 11.0.20. There are no intended changes to hovers, diagnostics or formatting.
