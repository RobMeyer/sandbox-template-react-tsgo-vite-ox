# sandbox-template-react-tsgo-vite-ox

React 19 · TypeScript (tsgo) · Vite + Rolldown · oxlint · oxfmt

## Setup

```sh
npm install
npm run setup   # configures git hooks
```

## Scripts

```sh
npm run dev          # Vite dev server (http://localhost:5173)
npm run build        # production build via Rolldown → dist/
npm run preview      # preview the production build locally
npm run type-check   # tsgo --noEmit
npm run lint         # oxlint src/
npm run fmt          # oxfmt
npm run fmt:check    # oxfmt --check
```

## Config files

```
oxlint.json          → lint rules
.oxfmtrc.json        → format rules
tsconfig.app.json    → TypeScript for src/ files
tsconfig.node.json   → TypeScript for vite.config.ts / tooling
vite.config.ts       → Vite + Rolldown plugins and build options
```

## Vite: importing assets as URLs

Append `?url` to any import — Vite resolves it to a public URL string at build time. Works for images, audio, fonts, WASM, any binary.

```ts
import logoUrl from './assets/logo.png?url'
import audioUrl from './assets/sound.mp3?url'
import wasmUrl from './lib/module.wasm?url'
import fontUrl from './fonts/inter.woff2?url'
```

## Vite: importing raw text

Append `?raw` to import file contents as a plain string — useful for shaders, CSV, SQL, config snippets, etc.

```ts
import shaderSrc from './shaders/frag.glsl?raw'
import csvData from './data/sample.csv?raw'
import sqlQuery from './queries/users.sql?raw'

console.log(shaderSrc) // full file text as a string
```

## Vite: Web Workers (TypeScript)

Append `?worker` to a `.ts` file to get a typed Worker constructor. The worker is bundled as a separate chunk with full TypeScript support.

```ts
import MyWorker from './my.worker.ts?worker'

const worker = new MyWorker()
worker.onmessage = (e: MessageEvent<string>) => console.log(e.data)
worker.postMessage('hello')
worker.terminate()

// Shared Web Worker (shared across tabs):
import MyShared from './my.worker.ts?sharedworker'

// Inline worker (base64-bundled, zero network requests):
import MyInline from './my.worker.ts?worker&inline'
```

See `src/example.worker.ts` for a working example.

## Type checking with tsgo

This project uses `tsgo` — the Go-based TypeScript compiler. It is a drop-in replacement for `tsc` and significantly faster for large projects.

```sh
# Global install (recommended for IDE integration):
npm install -g @typescript/native-preview

# Type-check via npm script:
npm run type-check
```

`tsgo` is a preview — some advanced `tsc` flags may not be supported yet. See [microsoft/typescript-go](https://github.com/microsoft/typescript-go) for status.
