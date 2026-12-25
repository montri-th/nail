# Verification record — release 0.2.1 (2026-12-25)

## Automated

- `npm test`: 181 pass, 0 fail (run 2026-12-25 on the generated repository).
- `check-new-demo.mjs` of the demo hub (starter naming citymeter-shell 0.7.8): every check passes (files, shell, discovery, languages, versions, identity, trend, trend-files, hygiene, campus, budget).
- Data: the page's default view holds every listing of the export (228); 100 of them pass the sheet's count rule. The sheet was read on 2026-12-25; the export's SHA-256 is `4fdd6132163b49ea7c1a2f7b033dc6c60ad9de861af7fce213e981c6473aa533`.
- Brand marks: 56 of 96 brands; every file used has the SHA-256 the research register records for that brand id, and the bytes in the sprite have the SHA-256 the manifest records.
- Contact data: no published file carries a telephone number, an e-mail address or a LINE account, read percent-decoded too; 19 source links are withheld for that reason.

## Rendered locally

- 2026-12-25, headless Chromium with software WebGL, the files of this release served from a local web server beside what the sibling demos publish. The basemap's tile host is not reachable there, so the basemap itself (roads, water, context buildings) was empty.
- Five views: Thai, light, 1440 × 900 · English, dark, 1440 × 900 · Thai, light, 393 × 740 · English, dark, 393 × 740 · Bangkok in Thai, light, 1440 × 900.
- In all five: no error in the console, no failed request of the page's own, no sideways scroll, no clipped text, no text under 12 px, no English string missing (`window.__citymeterI18n.missing` empty), no map label that reads 0.
- What the first view said: “228 รายการในทะเบียนวิจัย · 100 ผ่านเกณฑ์นับของชีต · 128 รอตรวจหรือไม่นับ · รายการซ้ำและส่วนย่อย 1 รายการแสดงไว้ แต่ไม่รวมในยอดพื้นที่” · “20% ของแบรนด์อยู่ใน 3 ย่านนี้ อโศก–สุขุมวิท · สยาม · ราชประสงค์–ชิดลม 19 จาก 96 แบรนด์ · 27 จาก 227 รายการ”; in English: “228 listings in the research register · 100 pass the sheet’s count rule · 128 wait for a check or are not counted · 1 duplicate listing or part of a listed place is shown and left out of the area totals”. The legend read “ย่าน · จำนวนแบรนด์”; Bangkok: “127 รายการในทะเบียนวิจัย · 70 ผ่านเกณฑ์นับของชีต · 57 รอตรวจหรือไม่นับ · รายการซ้ำและส่วนย่อย 1 รายการแสดงไว้ แต่ไม่รวมในยอดพื้นที่”.
- In 3 of the views the page asked for 15 CityMETER building tiles; the test browser may not reach outside hosts, so they did not arrive. Those blocked requests are the only lines the console carried, and the page went on without them.

## Live

- Release 0.1.0 was published on 24 December 2026; the files GitHub Pages served were compared byte for byte with the repository: 107 of 107 the same.
- Release 0.2.0 was published on 25 December 2026; the files GitHub Pages served were compared byte for byte with the repository: all the same.
- The live check of release 0.2.1 is written here after it is published.

## Not checked

- Whether each listing is an open shop today (no field visit).
- Whether each brand's mark is its current one (the research register's file is taken as it is).
- Browsers other than Chromium.
- A mall's campus with the real building tiles: the tile host is not reachable where this release was built, so it was drawn with stand-in buildings (Beauty Stores and Car Service for release 0.2.1); the real ones are to be looked at on the published page.
- The English names of brands and shops (they stay as their sources write them).
