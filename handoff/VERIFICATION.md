# Verification record — release 0.1.0 (2026-12-24)

## Automated

- `npm test`: 129 pass, 0 fail (run 2026-12-24 on the generated repository).
- `check-new-demo.mjs` of the demo hub: every check passes (files, shell, discovery, languages, versions, identity, trend, trend-files, hygiene, budget).
- Data: the count of the page's default cohort (99) equals the rows of the export that pass the count rule and name a province; the export's SHA-256 is `74e315c0626ed45887fc43da6c95468388dc67f5caf935bb321a765307277808`.

## Rendered locally

Rendered on 2026-12-24 from the files of this release in headless Chromium (Playwright). The basemap's tile host cannot be reached from the build machine, so the base map was blank and only the page's own layers drew.

| View | Ready after |
|---|---|
| Thai, light theme, 1440 × 900 | 0.9 s |
| English, dark theme, 1440 × 900 | 0.9 s |
| Thai, light theme, 393 × 740 | 0.7 s |
| English, dark theme, 393 × 740 | 0.7 s |
| Thai, Bangkok opened by its address (`?at=BKK`), 1440 × 900 | 0.7 s |

- In all five views the page became ready (slowest 0.9 s) with no console error, no failed request for one of its own files, no sideways scroll, no clipped text, no text smaller than 12 px and no notice of a missing file; the map canvas and the area context chart were on the page.
- English pages: `window.__citymeterI18n.missing` was empty. Neighbourhood names stay Thai on the English page (the central neighbourhood registry has no English names); the language link reads “ไทย”.
- The first finding of the Thai overview read: “ข้อค้นพบแรก 33% ของแบรนด์อยู่ใน 3 ย่านนี้ อโศก–สุขุมวิท · สยาม · คลองสาน–ไอคอนสยาม 14 จาก 43 แบรนด์ · 17 จาก 99 สาขา แบรนด์เฉพาะย่านมากที่สุด: อโศก–สุขุมวิท 9/9 ดูทุกย่าน เปรียบเทียบย่าน”.
- Not covered by this local render: the base map, 3D buildings and map labels (they need the tile host), touch gestures, and browsers other than Chromium.

## Live

Not recorded here yet: the byte check against the live page and the walk of the live page are written into this file after the release is published.

## Not checked

- Whether each outlet is open today (no field visit).
- Browsers other than Chromium.
- The English names of brands and shops (they stay as their sources write them).
