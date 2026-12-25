/**
 * CityMETER · Nail Salon — what belongs to this dataset. Everything else in js/ is the code of the demo kind
 * (“branded shops”, docs/new-demo/STARTER.md of the demo hub) and reads its words from here.
 */

/** Identity. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry declares it. */
export const DATASET = Object.freeze({
  key: "nail",
  nameEn: "Nail Salon",
  nameTh: "ร้านทำเล็บ",
  nounTh: "ร้านทำเล็บ",
  nounEn: "nail salons",
  footName: "Nail Salon Thailand",
  sourceTh: 'ชีตวิจัย CityMETER',
  sourceEn: 'CityMETER research register',
  repository: 'https://github.com/montri-th/nail',
});

/** The name the page uses to remember the reader's theme for this demo (index.html data-theme-key). */
export const THEME_KEY = "citymeter-nail-theme";

/**
 * Groups of the page, in the order of the categorical series (series.01–.06): built by scripts/build-data.py from the
 * research master's own values (scripts/dataset.json `segments`). Thai is the source text (English: js/lang-en.js).
 */
export const SEGMENTS = Object.freeze({
  chain: "ร้านทำเล็บในศูนย์การค้าและเครือร้าน",
  specialist: "ร้านทำเล็บเฉพาะทาง",
  mixed: "ซาลอนหลายบริการที่มีทำเล็บ",
  other: "รายการอื่นในทะเบียน",
});

/** Short Thai labels for dense surfaces (matrix columns, chips). */
export const SEGMENT_SHORT = Object.freeze({
  chain: "ในศูนย์ เครือร้าน",
  specialist: "เฉพาะทาง",
  mixed: "ซาลอนหลายบริการ",
  other: "อื่น ๆ",
  __unclassified__: 'ยังไม่จัดกลุ่ม',
});

/** The area context the overview reads from CityMETER · Administrative Area (js/trend-view.js). */
export const CONTEXT = Object.freeze({"kind": "pack", "measure": "population-age-15-59", "th": "คนอายุ 15–59 ปีในทะเบียน", "en": "People aged 15–59 in the register", "sourceTh": "ทะเบียนราษฎร (CityMETER production)", "sourceEn": "civil register (CityMETER production)", "unitTh": "คน", "grainTh": "รายเดือน", "path": "../administrativearea/data/trend/population-pack/<CODE>.json"});
