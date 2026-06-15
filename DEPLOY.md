# Publishing SmartCoopHub Docs

## Quick start (local)

```powershell
cd docs
npm install
npm run dev
```

Open **http://localhost:5173** — the branded home page is at `/` (file: `docs/index.md`).

> **Important:** The home page must be `docs/index.md` with `layout: home` frontmatter. Do not rely on `README.md` alone — that caused the previous "Home Not Found" error.

## Production build

```powershell
npm run build
```

Output: `docs/.vitepress/dist/`

## Brand assets

| Asset | Path |
|-------|------|
| Logo | `docs/public/smartcoophub-logo.png` |
| Theme CSS | `docs/.vitepress/theme/custom.css` |
| Brand color | `#f5a623` (amber/gold) |

Replace screenshot placeholders in content pages by adding PNGs to `docs/public/screenshots/` and updating `<figure class="docs-screenshot">` blocks.

## Internal docs excluded from site

Developer-only markdown (Figma analyses, backend gap docs, etc.) is excluded via `srcExclude` in `.vitepress/config.mts`. End-user pages live under `member/`, `cooperative/`, and `affiliate/`.

## Deploy to Laravel (WAMP)

```powershell
npm run build
xcopy /E /I /Y .vitepress\dist ..\Backend\core\public\docs
```

Add to `.vitepress/config.mts` if served under subpath:

```ts
base: '/docs/',
```

## Deploy to Netlify / Vercel

- **Base directory:** `docs`
- **Build command:** `npm run build`
- **Publish directory:** `.vitepress/dist`
