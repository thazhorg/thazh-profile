# Personal Profile Website — Digital Identity Hub

A standalone, Linktree-independent personal profile / link-in-bio website:
avatar, bio, 13 social platforms (9 URL links + 4 QR-code platforms),
other links, three contact emails, and a Products & Services section that
is honestly marked **“Đang cập nhật” (Coming Soon)** — no fake products.

Built with **Next.js 15 (App Router) + TypeScript + AstryX UI Components
v0.7.17 (neutral theme)**, mobile-first, with a working dark/light toggle,
SEO + Open Graph metadata, and accessible keyboard navigation.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm run start      # serves the production build
```

Checks (all must pass before shipping):

```bash
npm run lint       # ESLint (Next.js core-web-vitals + TypeScript)
npx tsc --noEmit   # typecheck (also in `npm run typecheck`)
npm run build      # production build
npx astryx doctor  # AstryX health check (also: npx astryx doctor --built .next)
```

Verified on 2026-12-03 (Node v24.22.1, npm 10.9.4):

| Check | Result |
| --- | --- |
| `npm run lint` | ✅ pass, no warnings/errors |
| `npx tsc --noEmit` | ✅ pass |
| `npm run build` | ✅ pass — `/` static, First Load JS 203 kB |
| `npx astryx doctor` | ✅ 25 pass, 0 fail, 0 warn |
| `npx astryx doctor --built .next` | ✅ 27 pass, 0 fail, 0 warn |
| Production smoke test (`npm run start` + curl) | ✅ HTTP 200; all 13 platforms, 3 emails, 1 other link and the Coming Soon section present in the HTML; `/avatar.png` and `/icon.svg` HTTP 200 |

## Editing your profile — everything lives in one file

**`src/data/profile.ts`** is the single source of truth. No component
hardcodes personal data. Edit it, rebuild, done.

| What | Where in `profile.ts` | How |
| --- | --- | --- |
| Display name, username, verified flag, bio | `profile` | Edit the fields. Bio is clamped to 200 chars by `getDisplayBio()` and the UI shows the `n/200` count. |
| Avatar (1:1, shown circular) | `profile.avatarSrc` | Real remote photo supplied by the user: `http://cdn.thazh.site/pr5/avatar-public/avatar.png` (474×474, verified HTTP 200 on 2026-12-04). The local `public/avatar.png` is kept only as the Avatar `fallbackSrc` if the remote image fails. To change it, point the field at a new file or URL. |
| Social links (URL type) | `socialLinks`, `type: "url"` | Real URLs from thazhorg/thazh-profile: Facebook, Messenger, Instagram, Threads, TikTok, Telegram, Locket Widget, VK, X. |
| Social links (QR type) | `socialLinks`, `type: "qr"` | **Do not generate a QR from a URL.** QR images are real remote posters supplied by the user on `cdn.thazh.site` (WeChat, Douyin, Xiaohongshu, Weibo) — see `profile.ts`. They are portrait posters, shown with `object-fit: contain` on a white card so the whole image is visible. Clicking a QR platform opens a dialog with the large QR, the account name below, and a download button (fetch-as-blob; if the fetch fails it opens the image in a new tab instead). **WeChat is the exception: its URL redirects to an InfinityFree 403 page (verified 2026-12-04), so the UI shows a graceful error state for WeChat instead of a broken image — do not claim it loads.** A QR image can also be a local upload in `public/qr/` (see `public/qr/README.md`) by setting `qrImage` to that path. |
| Other links | `otherLinks` | Real data from thazhorg/thazh-profile: only **Blog cá nhân** (`https://thazh.site/blog`) is active. Portfolio and “Dự án của mình” are commented out in the repo — do not add them back without the owner. Add/edit entries: `title`, `url`, optional `description`, `iconLabel`, `visible`. |
| Contact emails | `contactEmails` | Real addresses from thazhorg/thazh-profile: `hgtienthanh@gmail.com` (cá nhân), `me@thazh.site` (công việc), `hoangthanh@thazh.site` (Email khác). Each row has a `mailto:` link and a copy-to-clipboard button with “Đã sao chép” feedback. |
| Products & Services | `products`, `productsStatus` | The list is intentionally **empty**: the section shows “Đang cập nhật” with neutral placeholder cards and no fake products. To launch a product, add an entry (`name`, `description`, optional `imageSrc`/`url`, `status`) — the UI renders it. |
| Site domain (SEO / Open Graph) | `src/app/layout.tsx` (`SITE_URL`) | Real domain from thazhorg/thazh-profile: `https://thazh.site`. |

Set `visible: false` on any link to hide it without deleting it.
Invalid (non-http/https) URLs are filtered out at render time by
`isValidHttpUrl()` and never crash the page.

## AstryX UI Components — verified usage

AstryX was installed and verified from the official docs/CLI
(`https://astryx.atmeta.com/docs/getting-started`, read 2026-12-03):

```bash
npm install @astryxdesign/core @stylexjs/stylex @astryxdesign/theme-neutral @astryxdesign/cli
npx @astryxdesign/cli init        # created AGENTS.md / GEMINI.md
npx astryx theme add neutral      # generated astryx-themes.js
```

Setup in code (per docs): `src/app/globals.css` imports
`@astryxdesign/core/reset.css` and `@astryxdesign/core/astryx.css`;
`src/components/ThemeProvider.tsx` wraps the app in
`<Theme theme={themes[defaultThemeSlug]} mode={...}>`.

Every AstryX component used was confirmed with
`npx astryx component <Name>` (exact import path + props — no invented
APIs). Components actually used:

| Component | Verified import | Used for |
| --- | --- | --- |
| `Avatar` | `@astryxdesign/core/Avatar` | Profile photo (size 128, circle) |
| `Badge` | `@astryxdesign/core/Badge` | “Đang cập nhật” status in Products & Services |
| `Button` | `@astryxdesign/core/Button` | QR-platform rows, QR download |
| `Card` | `@astryxdesign/core/Card` | Contact rows, Coming Soon placeholder cards |
| `Dialog`, `DialogHeader` | `@astryxdesign/core/Dialog` | Large-QR modal |
| `Divider` | `@astryxdesign/core/Divider` | Section separators |
| `EmptyState` | `@astryxdesign/core/EmptyState` | Coming Soon status |
| `Heading` | `@astryxdesign/core/Heading` | Page/section headings (h1–h3) |
| `IconButton` | `@astryxdesign/core/IconButton` | Theme toggle, copy-email buttons |
| `Link` | `@astryxdesign/core/Link` | External links (`isExternalLink` adds the external icon + safe `rel`), `mailto:` links |
| `Stack`, `VStack` | `@astryxdesign/core/Stack`, `@astryxdesign/core/VStack` | Layout / spacing |
| `Switch`, `Section` | verified via CLI | Not needed for this page (theme toggle uses IconButton; sections use VStack) |
| `Text` | `@astryxdesign/core/Text` | Body / supporting text |
| `Theme` | `@astryxdesign/core/theme` | Theme wrapper; `mode="light" \| "dark" \| "system"` drives dark/light mode |
| `Tooltip` | `@astryxdesign/core/Tooltip` | Verified-badge explanation |

Layout frame: the CLI's `astryx build` named the **settings** page
template the closest match (stacked sections, continuously scrolling);
its stacked-section frame informed the page, while its app-shell
navigation was not appropriate for a single-column profile page and was
not used. The `LinkExternalLinks` block example informed the link rows.

**Deviations from AstryX agent guidance, and why:**

- A small `src/app/globals.css` (in addition to the required AstryX
  imports) styles what AstryX has no equivalent for: link rows, monogram
  tiles, QR images, scroll reveal. It uses AstryX theme tokens only
  (`var(--color-…)`, `var(--spacing-…)`, `var(--radius-…)`) — no
  hardcoded palette.
- Brand tiles are plain initial letters, **not official brand logos**;
  no logo artwork is claimed or reproduced.
- `Button` has no `download` prop (the CLI docs list `download` on
  `Link`, not `Button`), so the QR download fetches the image as a blob
  and triggers it with a temporary anchor; if the fetch fails (e.g.
  WeChat 403 / CORS) it opens the image in a new tab instead.
- `Reveal.tsx` uses one plain wrapper element for its
  IntersectionObserver — AstryX has no scroll-reveal primitive.
- ESLint: `eslint-config-next@15.5` ships legacy configs, so
  `eslint.config.mjs` wraps them with the official `FlatCompat` bridge
  (`@eslint/eslintrc`).

## Project structure

```
├── astryx-themes.js            # generated by `npx astryx theme add neutral`
├── public/
│   ├── avatar.png              # local fallback avatar (remote avatar is used first)
│   └── qr/                     # your uploaded QR images go here
├── src/
│   ├── app/
│   │   ├── globals.css         # AstryX CSS + small token-based page styles
│   │   ├── icon.svg            # favicon (placeholder monogram)
│   │   ├── layout.tsx          # metadata / SEO / Open Graph + ThemeProvider
│   │   └── page.tsx            # home page (Server Component, stacked sections)
│   ├── components/
│   │   ├── BrandMark.tsx       # neutral monogram tile (not a brand logo)
│   │   ├── ContactSection.tsx  # client: copy-to-clipboard
│   │   ├── OtherLinks.tsx      # server
│   │   ├── ProductsSection.tsx # server: Coming Soon + placeholder cards
│   │   ├── ProfileHeader.tsx   # server: avatar, name, verified badge, bio
│   │   ├── QrDialog.tsx        # client: large-QR dialog + download
│   │   ├── Reveal.tsx          # client: restrained scroll-in animation
│   │   ├── SocialLinks.tsx     # client: 13 platforms + QR dialog state
│   │   └── ThemeProvider.tsx   # client: AstryX Theme + dark/light toggle
│   └── data/
│       └── profile.ts          # ★ ALL profile content — edit here
├── .env.example                # optional Supabase / Cloudinary (not required)
└── README.md
```

`"use client"` is used only where interaction is needed (theme toggle,
QR dialog, copy buttons, scroll reveal). Everything else is a Server
Component. No secrets are exposed on the client; `.env.example` lists
only optional, commented-out variables.

## Deploy

Any Node host works (Vercel, Netlify, a VPS, Docker). Minimal flow:

```bash
npm ci
npm run build
npm run start   # or deploy the `.next` output with your host's adapter
```

Set the real domain in `src/app/layout.tsx` (`SITE_URL`) before
deploying so Open Graph images resolve. No database is required: content
is static from `src/data/profile.ts`. To use a custom domain, point its
DNS at the host and update `SITE_URL`.

## Admin dashboard — architecture only (no fake dashboard)

There is **no `/admin` route in this version, by design**: a dashboard
without auth and persistence would be a fake. The architecture is ready
for a real one:

- **Single data source:** `src/data/profile.ts` is the only place content
  lives today. The admin would read/write the same shape (see the
  `Profile` / `SocialLink` / `OtherLink` / `ContactEmail` / `Product`
  types) through a data layer, not by editing components.
- **Planned route structure:** `/admin` (protected) with sections for
  Profile (avatar, name, username, badge, bio), Social links & QR
  uploads, Other links, Contact emails, Products & Services.
- **Auth (required before building it):** Supabase Auth (email + password
  or OAuth) with a single owner account; middleware guarding `/admin/*`;
  never ship an unprotected admin page.
- **Persistence (required):** Supabase PostgreSQL tables mirroring the
  types in `src/data/profile.ts` (`profiles`, `social_links`,
  `other_links`, `contact_emails`, `products`), with Row Level Security:
  public read-only `SELECT` for the published profile, all writes
  restricted to the authenticated owner (service-role key server-side
  only). Image uploads go to Supabase Storage (or Cloudinary) — see
  `.env.example` for the variable names.
- **Migration path:** replace the `src/data/profile.ts` static export
  with a server-side fetch (cached, revalidated on admin save) keeping
  the same types, so no component changes.

## Placeholder vs. real

| Item | Status |
| --- | --- |
| Name “Hoang Thanh” (@thazh), bio, avatar | Real data from thazhorg/thazh-profile; avatar is the real remote image on cdn.thazh.site |
| Username `@thazh` | Real — from thazhorg/thazh-profile |
| Social URLs (9) | Real — Facebook, Messenger, Instagram, Threads, TikTok, Telegram, Locket Widget, VK, X (see `profile.ts`) |
| QR images (4) | **Real remote posters on cdn.thazh.site** — Weibo, Douyin, Xiaohongshu verified HTTP 200; WeChat redirects to an InfinityFree 403 page, so its dialog shows an error state. No fake QR generated |
| QR account names (4) | Real — WeChat `hoangthazh`, Douyin `thazh`, Xiaohongshu `thazh`, Weibo `hgthazh` |
| Other links (1) | Real — only Blog cá nhân (`https://thazh.site/blog`); Portfolio / “Dự án của mình” stay commented out per the repo |
| Emails (3) | Real — `hgtienthanh@gmail.com`, `me@thazh.site`, `hoangthanh@thazh.site` |
| Products & Services | Empty by design — “Đang cập nhật” |
| AstryX, Next.js, TypeScript, icons, theme toggle, copy, QR dialog, SEO/OG | Real and verified (see checks above) |
