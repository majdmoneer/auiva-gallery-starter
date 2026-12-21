# AUIVA Gallery Starter

A standalone Angular teaching project inspired by AUIVA's architecture gallery. This is a fresh implementation of the gallery flow, not an export of the production site. New learners can follow one project from data, to a searchable card, to its own detail page.

## Run locally

Use Node.js 22.22.3+ in the 22.x line, or Node.js 24.15+ in the 24.x line, with npm:

```sh
npm ci
npm start
```

Open `http://127.0.0.1:4200`. Once dependencies are installed, the app does not need an internet connection, credentials or a backend. For a production bundle, run `npm run build`; serve `dist/gallery/browser` with a static HTTP server. Hash routes work on static hosting without server-side routing rules.

## Read the code

| File or folder | Start here |
| --- | --- |
| `src/app/projects.ts` | Type the sample records, add a project, or change the search logic. |
| `src/app/gallery.ts` | Learn how state drives filtering and cards. |
| `src/app/project-page.ts` | Read a URL parameter, show a project, or handle a missing slug. |
| `src/main.ts` | Read the two routes and the app shell. |
| `src/styles.css` | Change the type, spacing, colors and mobile layout. |
| `public/art/` | Original SVG studies for three fictional projects. |

Run `npm test` to check filtering, Arabic-title search, missing project IDs and sample-image paths.

## بالعربي

هذا مشروع تعليمي مستقل لمعرض أعمال معمارية. بعد تثبيت Node.js شغّل `npm ci` ثم `npm start`، وافتح `http://127.0.0.1:4200`. لتضيف مشروع، ابدأ بملف `src/app/projects.ts` وحط صورة عندك إذن باستخدامها داخل `public/art`. جرّب البحث والتصنيف وصفحة تفاصيل المشروع. ما في حاجة لحساب أو خادم خارجي بعد تثبيت الحزم.

## What's included

Three fictional studies with original sample art, category filtering, search, and project detail pages with a short design brief. No production source, history, sign-in, profiles, admin tools, analytics, deployment workflows, real student work, or private configuration is included. The AUIVA name identifies the project; the MIT license covers the starter code and original sample artwork, not AUIVA trademarks. Dependencies keep their own licenses and are installed separately.
