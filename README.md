# Amtreol Enterprise — 3D Premium Website

**Beyond Bags. Engineered Industrial Protection.**

Next.js 15 + TypeScript + React Three Fiber + Drei + GSAP ScrollTrigger + Framer Motion.

---

## Step-by-step: run it

### Option A — automatic (recommended)
1. Open this folder in VS Code (`File → Open Folder`).
2. VS Code asks *"Allow automatic tasks?"* → click **Allow**.
3. The dev server installs and starts by itself. Open http://localhost:3000

### Option B — one double-click
Double-click **`start-dev.bat`** in this folder. It installs (first time only), opens the browser and starts the server.

### Option C — manual
```powershell
cd "C:\Users\premp\OneDrive\Desktop\Amtreol website\amtreol-3d-website"
npm install
npm run dev
```

## VS Code automation included

| File | What it does |
|---|---|
| `.vscode/tasks.json` | Auto-installs + starts dev server when the folder opens; build task on `Ctrl+Shift+B` |
| `.vscode/launch.json` | `F5` debugging in Chrome or the Next.js server |
| `.vscode/settings.json` | Format-on-save, workspace TypeScript |
| `.vscode/extensions.json` | Recommended extensions (Prettier, ESLint, Error Lens…) |
| `start-dev.bat` | Double-click launcher outside VS Code |

## Where things live

```
app/                    pages (App Router)
  page.tsx              Home — 12 sections, 3D hero, pinned journey
  products/             6 products, each with its own 3D animation
  industries/           10 industries + capability document section
  manufacturing-quality/ journey, protection system, documents
  about-contact/        about, why-us, WhatsApp quote form
components/
  3d/HeroScene.tsx      floating product universe (hero)
  3d/ProductScenes.tsx  6 product-specific animations
  3d/primitives.tsx     FilmRoll, LinerBag, Granules building blocks
  JourneyStrip.tsx      GSAP ScrollTrigger pinned horizontal section
  QuoteForm.tsx         short form → opens WhatsApp with prefilled message
lib/site.ts             ALL editable content: products, industries, CONTACT
```

## Before going live — 3 things to edit

1. **`lib/site.ts` → `CONTACT.whatsapp`** — replace `919999999999` with the real number (digits only, country code first). Phone display + email are next to it.
2. **`public/brand/`** — drop the real Amtreol logo files here.
3. **`public/docs/`** — add *watermarked* COA samples only (rule: originals never published).

## Upgrading the 3D later (optional)

Current 3D is procedural (no downloads needed). To use Blender models:
1. Export `.glb` from Blender.
2. Put files in `public/models/`.
3. Load with drei's `useGLTF("/models/your-file.glb")` inside the scene components.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to vercel.com → New Project → import the repo → Deploy (no config needed).

## Content rules honored (from the handoff)

- No machine brand/name/model anywhere.
- Original COA never shown publicly — watermarked samples only.
- Factory capacity wording: "output depends on micron, width, size and product type".
- Minimum order note "50 kg each size" on every product + forms.
- Short inquiry form (4 fields) with WhatsApp-first flow.
