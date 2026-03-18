# next-proxy-pageextensions-repro

Reproduces a Next.js standalone build bug with compound `pageExtensions` and a root `proxy` file.

## Repro

```bash
pnpm install
NODE_ENV=production CI=1 pnpm build
```

## Expected

Because `proxy.api.js` is the root proxy file and exports `runtime = "nodejs"`, Next should:

- write `/_middleware` into `.next/server/functions-config-manifest.json`
- copy `.next/server/middleware.js` into `.next/standalone/.../.next/server/middleware.js`

## Actual

Next emits:

- `.next/server/middleware.js`
- `.next/server/middleware.js.nft.json`

But it does not:

- write `/_middleware` into `functions-config-manifest.json`
- copy `middleware.js` into standalone output

## Why this seems wrong

`proxy.api.js` matches the proxy detection regex built from `pageExtensions`, but later classification uses `path.parse(...).name === "proxy"`, which fails for `proxy.api.js` because the parsed name is `proxy.api`.
