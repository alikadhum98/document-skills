const {
  Document, Packer, Paragraph, TextRun, Footer, PageNumber,
  AlignmentType, UnderlineType, LineRuleType, Tab,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, VerticalAlign,
} = require("docx");
const fs = require("fs");

const FONT = "Simplified Arabic";
const S_BODY = 28;   // 14pt
const S_H2 = 30;     // 15pt
const S_H1 = 32;     // 16pt
const S_TITLE = 36;  // 18pt
const S_FOOT = 20;   // 10pt footer
const GAP = 60;      // 3pt
const CM = 566.93;                        // twips per cm
const IND_FIRST = Math.round(0.7 * CM);   // 397 = first line of body paragraphs
const IND_START = Math.round(1.0 * CM);   // 567 = list body indent
const IND_HANG = Math.round(0.5 * CM);    // 283 = list hanging
// second level: a typed Symbol bullet, text at 851 with hanging 284, so the
// bullet sits under the text of the numbered item above it. Approved 30/10/2026
// for letters and reports alike, in place of the letters أ ب ت.
const IND_SUB = 851;
const IND_SUB_HANG = 284;
const BULLET = "";                  // the bullet Word writes in Symbol

const DIAC = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

// house text rules: no diacritics, no tatweel, no quotation marks, no semicolon
function clean(t) {
  // direction marks are the engine's to place, so any in the source are dropped
  let s = String(t == null ? "" : t).replace(DIAC, "").replace(/[‎‏]/g, "");
  s = s.replace(/[\u00AB\u201C\u201E\u201F\u2039]/g, "(")
       .replace(/[\u00BB\u201D\u203A]/g, ")");
  let n = 0;
  s = s.replace(/"/g, () => (n++ % 2 === 0 ? "(" : ")"));
  s = s.replace(/\s*[;\u061B]\s*/g, "\u060C ");
  // house punctuation: Latin comma inside Arabic prose becomes the Arabic comma
  s = s.replace(/(?<=[\u0600-\u06FF\u0660-\u0669])\s*,(?=\s|$)/g, "\u060C");
  s = s.replace(/,(?=\s*[\u0600-\u06FF])/g, "\u060C");
  W.scan(s);
  return s;
}

// rules 23 and 24 watchdogs come from arabic_rules.js, the single source shared
// with the other Arabic engines. It must sit next to this file, with its json.
let RULES;
try { RULES = require("./arabic_rules"); }
catch (e) { throw new Error("arabic_rules.js and arabic_rules.json must be copied next to ar_docx.js: " + e.message); }
const W = RULES.watch();
const accReport = () => W.acc();
const hamzaReport = () => W.hamza();
const strip = clean;
const AR = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
const toAr = (n) => String(n).replace(/[0-9]/g, (d) => AR[+d]);
// Arabic decimal separator between two Arabic-Indic digits
const arNum = (t) => toAr(t).replace(/(?<=[\u0660-\u0669])\.(?=[\u0660-\u0669])/g, "\u066B");

// house punctuation: quotation marks become parentheses, no semicolon
const punct = (t) => t
  .replace(/\u00AB\s*([^\u00BB]*?)\s*\u00BB/g, "($1)")
  .replace(/\u201C\s*([^\u201D]*?)\s*\u201D/g, "($1)")
  .replace(/\u2018\s*([^\u2019]*?)\s*\u2019/g, "($1)")
  .replace(/"\s*([^"]*?)\s*"/g, "($1)")
  .replace(/[\u061B;]/g, "\u060C");

// ---------------------------------------------------------------------------
// Latin islands. A token that carries a Latin letter (1A1a, FCCC/SBI/2026/L.6,
// IPCC Inventory Software) is emitted as its own run without rtl, tagged en-US,
// between two LRM marks, so Word keeps its digits Latin (COP31, OGMP 2.0,
// EU Methane Regulation 2024/1787). The Arabic run after it opens with an RLM
// so the punctuation that follows stays on the Arabic side. This is the
// treatment of letterhead.py in moccc-letterhead-v1, approved 30/10/2026.
// ---------------------------------------------------------------------------
const LAT = /[A-Za-z0-9][A-Za-z0-9 .,\/_:'&()+%\u2013\u2014-]*[A-Za-z0-9]|[A-Za-z0-9]/g;

// A numeric date (4/12/2026 or 20/11) is emitted as one isolated LTR segment so
// Word never reorders its parts. Without this the bidi algorithm treats every
// digit group as a unit and the year drifts to the head of the date.
const DATE = /[0-9\u0660-\u0669]{1,4}\s*\/\s*[0-9\u0660-\u0669]{1,2}(?:\s*\/\s*[0-9\u0660-\u0669]{1,4})?/g;

function splitDates(chunk) {
  const out = [];
  let last = 0;
  chunk.replace(DATE, (m, i) => {
    if (i > last) out.push({ t: chunk.slice(last, i), lat: false });
    out.push({ t: m.replace(/\s*\/\s*/g, "/"), lat: false, date: true });
    last = i + m.length;
    return m;
  });
  if (last < chunk.length) out.push({ t: chunk.slice(last), lat: false });
  return out;
}

function segment(text) {
  const s = strip(text);
  const out = [];
  let last = 0;
  s.replace(LAT, (m, i) => {
    if (!/[A-Za-z]/.test(m)) return m;          // bare digits stay Arabic-side
    if (i > last) out.push(...splitDates(s.slice(last, i)));
    out.push({ t: m, lat: true });
    last = i + m.length;
    return m;
  });
  if (last < s.length) out.push(...splitDates(s.slice(last)));
  return out.length ? out : [{ t: s, lat: false }];
}

const LRM = "\u200E"; // marks the Latin island as LTR context for Word numerals
const RLM = "\u200F"; // separates the date groups so they order right to left
const WJ  = "\u2060"; // word joiner keeps the date whole at the end of a line
const NBSP = "\u00A0";

// A short island (up to three words: OGMP 2.0, NDC 3.0, G77 & China) is bound
// with non-breaking spaces so it never splits at the end of a line. A longer one
// (EU Methane Regulation 2024/1787, or a definition after rule 14) keeps normal
// spaces, or it would leave a wide gap in the justified line before it.
const islandText = (t) => (t.split(" ").length <= 3 ? t.replace(/ /g, NBSP) : t);

// The date keeps the Arabic direction and its three groups are ordered from
// right to left, so the reader meets the day first, then the month, then the
// year, while the digits inside each group keep their natural reading.
const dateText = (d) => d.split("/").join(WJ + RLM + "/" + RLM + WJ);

const R0 = (text, opts = {}) => {
  let prevLat = false;
  return segment(text).map((p) => {
    const ar = p.date ? dateText(arNum(p.t)) : arNum(punct(p.t));
    const run = new TextRun({
      text: p.lat ? LRM + islandText(p.t) + LRM : (prevLat ? RLM + ar : ar),
      font: FONT,
      size: S_BODY,
      ...opts,
      rightToLeft: !p.lat,
      language: p.lat ? { value: "en-US" } : undefined,
    });
    prevLat = p.lat;
    return run;
  });
};

// review marks: text between [[ and ]] is coloured red for the user to check
const R = (text, opts = {}) => {
  const t = String(text);
  if (!t.includes("[[")) return R0(t, opts);
  return t.split(/(\[\[[\s\S]*?\]\])/).filter((x) => x !== "").flatMap((x) =>
    x.startsWith("[[") ? R0(x.slice(2, -2), { ...opts, color: "FF0000" }) : R0(x, opts));
};

let counter = 0;
const resetCount = () => { counter = 0; };

const P = (extra = {}) => ({
  bidirectional: true,
  alignment: AlignmentType.JUSTIFIED,
  spacing: { before: 0, after: GAP, line: 240, lineRule: LineRuleType.AUTO },
  ...extra,
});

const HEAD = { bold: true, underline: { type: UnderlineType.SINGLE } };

// In a bidi paragraph Word reads LEFT as the start side, which is the right
// side in Arabic. So START_SIDE below is what produces right alignment.
const START_SIDE = AlignmentType.LEFT;

function title(text) {
  resetCount();
  return new Paragraph({
    ...P({ alignment: AlignmentType.CENTER }),
    children: R(text, { size: S_TITLE, ...HEAD }),
  });
}

function h1(text) {
  resetCount();
  return new Paragraph({ ...P({ alignment: START_SIDE }), children: R(text, { size: S_H1, ...HEAD }) });
}

function h2(text) {
  resetCount();
  return new Paragraph({ ...P({ alignment: START_SIDE }), children: R(text, { size: S_H2, ...HEAD }) });
}

// The size and run options exist for the letter builders below, which drop the
// body to 13 when a letter runs past two pages. Reports always call them bare.
// A paragraph with no Arabic letter at all (an English intervention quoted in
// full) is laid out left to right: bidi off, runs not rtl, tagged en-US, with
// the same justification and first-line indent, now on the left. The user set
// these paragraphs this way by hand on 11/12/2026, and en() builds one directly.
const isLatinPara = (t) => /[A-Za-z]/.test(String(t)) && !/[\u0600-\u06FF]/.test(String(t));

function en(text, size = S_BODY, opts = {}) {
  return new Paragraph({
    ...P({ bidirectional: false, indent: { firstLine: IND_FIRST } }),
    children: [new TextRun({ text: String(text), font: FONT, size, ...opts,
                             rightToLeft: false, language: { value: "en-US" } })],
  });
}

function body(text, size = S_BODY, opts = {}) {
  if (isLatinPara(text)) return en(text, size, opts);
  return new Paragraph({
    ...P({ indent: { firstLine: IND_FIRST } }),
    children: R(text, { size, ...opts }),
  });
}

// numbered items are justified, by the user's hand edits of 29/11 and 11/12/2026
function li(label, text, size = S_BODY, opts = {}, align = AlignmentType.JUSTIFIED) {
  counter += 1;
  const kids = R(toAr(counter) + ". ", { size, ...opts });
  if (text == null) kids.push(...R(label, { size, ...opts }));
  else kids.push(...R(label + ": ", { size, ...opts, bold: true }), ...R(text, { size, ...opts }));
  return new Paragraph({
    ...P({ alignment: align, indent: { left: IND_START, right: 0, hanging: IND_HANG } }),
    children: kids,
  });
}

// Second-level item under a numbered one. The bullet is typed, like the list
// numbers, and the tab after it reaches the hanging indent, so every line of the
// item starts at 851. It does not touch the count of the numbered list.
function sub(label, text, size = S_BODY, opts = {}, align = AlignmentType.JUSTIFIED) {
  const kids = [
    new TextRun({ text: BULLET, font: "Symbol", size, rightToLeft: true }),
    new TextRun({ children: [new Tab()], font: FONT, size, rightToLeft: true }),
  ];
  if (text == null) kids.push(...R(label, { size, ...opts }));
  else kids.push(...R(label + ": ", { size, ...opts, bold: true }), ...R(text, { size, ...opts }));
  return new Paragraph({
    ...P({ alignment: align, indent: { left: IND_SUB, right: 0, hanging: IND_SUB_HANG } }),
    children: kids,
  });
}

// --- tables ---------------------------------------------------------------
const CONTENT_W = 9026; // A4 minus 2.54 cm margins each side, in twips
const EDGE = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
const BORDERS = { top: EDGE, bottom: EDGE, left: EDGE, right: EDGE,
                  insideHorizontal: EDGE, insideVertical: EDGE };

function cell(text, width, opts = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 40, bottom: 40, left: 80, right: 80 },
    shading: opts.head ? { type: ShadingType.CLEAR, fill: "D9D9D9", color: "auto" } : undefined,
    children: (Array.isArray(text) ? text : [text]).map((t) => new Paragraph({
      bidirectional: true,
      alignment: opts.head ? AlignmentType.CENTER : AlignmentType.LEFT,  // LEFT = جهة البداية = اليمين في الفقرة ثنائية الاتجاه
      spacing: { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO },
      children: R(t, opts.head ? { bold: true } : {}),
    })),
  });
}

function table(headers, rows, ratios) {
  const n = headers.length;
  const r = ratios && ratios.length === n ? ratios : new Array(n).fill(1);
  const sum = r.reduce((a, b) => a + b, 0);
  const widths = r.map((x) => Math.round((CONTENT_W * x) / sum));
  widths[0] += CONTENT_W - widths.reduce((a, b) => a + b, 0);
  const head = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => cell(h, widths[i], { head: true })),
  });
  const bodyRows = rows.map((row) =>
    new TableRow({ children: row.map((t, i) => cell(t, widths[i])) }));
  return new Table({
    visuallyRightToLeft: true,
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: widths,
    borders: BORDERS,
    rows: [head, ...bodyRows],
  });
}

// --- official correspondence -------------------------------------------------
// Two modes. "memo" is an internal note on plain paper and follows the house
// type entirely. "official" is a letter printed on headed paper, so it keeps
// three declared exceptions: its own margins, the Sultan faces, and 16pt for
// the addressee block. Everything else is house style.
//
// Layout rules approved 30/10/2026 with moccc-letterhead-v1:
// - the body is 14, and drops to 13 with the attachments to 10 only when the
//   letter runs past two pages.
// - one blank line after the closing (before the attachments), one before the
//   copy-to block, and a signing space of 7 down to 3 blank lines of 10pt
//   Sultan normal before the signer's name, as much as the page allows.
// L.save(build, path) does the fitting: it builds, counts the pages, and
// rebuilds until two pages, one step at a time, in the order the user set by
// hand on 6/12/2026 (letter-fit-formatting): 1) signing space down to 4 lines,
// 2) a tight signature block with no space after its lines, 3) body 13 and
// attachments 10, 4) signing space down to 3. Points and sub-items are always
// justified since 11/12/2026, so the old justify step is gone.
// The wording is never shortened to fit.
//
// "minister" also carries the user's own style from the same letter: the
// signature block at start indent 5760 (all modes sit in the left half) and tight, the
// reference in regular weight, "... مع التقدير" on its own line under the
// closing request, 6pt before and after the subject, and the attachments as a
// dash list rather than numbered.

const F_HEAD = "Sultan Medium";
const F_SMALL = "Sultan normal";
const S_ADDR = 32;           // 16pt
const S_COPY = 20;           // 10pt
const S_BODY_COMPACT = 26;   // 13pt
const S_ATTACH = 24;         // 12pt
const S_ATTACH_COMPACT = 20; // 10pt
const SIG_LINES = [7, 4, 3]; // signing space: first, after fit step 1, least
const SIG_INDENT_MINISTER = 5760;   // start-side inset: block in the left half
const PAGE_W_A4 = 11906;            // A4 width in twips, docx's default page
const MAX_PAGES = 2;

const MONTHS = ["كانون الثاني","شباط","آذار","نيسان","أيار","حزيران",
                "تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول"];

const MARGIN_MEMO = { top: 1440, right: 1440, bottom: 1440, left: 1440 };
const MARGIN_OFFICIAL = {                 // headed paper
  top: Math.round(8 * CM),                // 4535 = 8 cm for the printed header
  bottom: Math.round(1 * CM),             // 567  = 1 cm
  right: Math.round(2 * CM),              // 1134 = 2 cm
  left: Math.round(2 * CM),
};
// "minister": a letter signed by the Minister of Environment on the ministry's
// headed paper. Same as "official" except the margins and the footer, set by
// the user on 6/12/2026: 9.5 cm top, 1.5 cm bottom, 2 cm right and left, and no
// page number, since the printed paper carries its own footer.
const MARGIN_MINISTER = {
  top: Math.round(9.5 * CM),              // 5386 = 9.5 cm
  bottom: Math.round(1.5 * CM),           // 850  = 1.5 cm
  right: Math.round(2 * CM),              // 1134 = 2 cm
  left: Math.round(2 * CM),
};

// an empty line of 10pt Sultan normal, as in the user's own letters: the same
// size in Simplified Arabic stands taller and eats the signing space
const blank = (keepNext = false) => new Paragraph({
  ...P({ alignment: START_SIDE }),
  keepNext,
  children: [new TextRun({ text: "", font: F_SMALL, size: S_COPY, rightToLeft: true })],
});

function letter(mode = "memo") {
  const official = mode === "official" || mode === "minister";
  const headRun = official ? { font: F_HEAD, size: S_ADDR, bold: true } : { bold: true };
  const small = official ? F_SMALL : FONT;
  const minister = mode === "minister";
  const margin = minister ? MARGIN_MINISTER : official ? MARGIN_OFFICIAL : MARGIN_MEMO;
  // signature inset on the start side: the block sits in the left half
  const sigIndent = minister ? SIG_INDENT_MINISTER
    : Math.round((PAGE_W_A4 - margin.left - margin.right) / 2);
  const st = { compact: false, sig: SIG_LINES[0], tight: minister };
  const bodySize = () => (st.compact ? S_BODY_COMPACT : S_BODY);

  const addressee = (text) => new Paragraph({
    ...P({ alignment: official ? START_SIDE : AlignmentType.CENTER }),
    children: R(text, headRun),
  });

  const subject = (text) => new Paragraph({
    ...P({ alignment: AlignmentType.CENTER,
           ...(minister ? { spacing: { before: 120, after: 120, line: 240,
                                       lineRule: LineRuleType.AUTO } } : {}) }),
    children: [
      ...R("م/ ", headRun),
      ...R(text, { ...headRun, underline: { type: UnderlineType.SINGLE } }),
    ],
  });

  const greeting = (text = "تحية طيبة...") => new Paragraph({
    ...P({ alignment: START_SIDE }),
    children: R(text, headRun),
  });

  const ref = (text) => body(text, bodySize(), minister ? {} : { bold: true });

  // minister: the courtesy ending sits on its own centred line under the request
  const closing = (text) => {
    const para = (t) => new Paragraph({
      ...P({ alignment: AlignmentType.CENTER }),
      children: R(t, headRun),
    });
    const m = minister && /^(.*?)\s*(\.\.\.\s*مع التقدير)\s*$/.exec(text);
    return m ? [para(m[1]), para(" " + m[2])] : para(text);
  };

  // the blank line after the closing comes with the attachments
  const attachments = (items, title = "المرافقات:") => {
    const sz = st.compact ? S_ATTACH_COMPACT : S_ATTACH;
    const head = new Paragraph({
      ...P({ alignment: START_SIDE }),
      children: R(title, { font: small, size: sz, bold: true,
                           underline: { type: UnderlineType.SINGLE } }),
    });
    const rows = items.map((t, i) => new Paragraph({
      ...P({ alignment: START_SIDE, indent: { left: IND_START, right: 0, hanging: IND_HANG } }),
      children: R((minister ? "- " : toAr(i + 1) + ". ") + t, { font: small, size: sz }),
    }));
    return [blank(), head, ...rows];
  };

  // Every mode: the block is centred in the left half of the page, the form of
  // all Iraqi official letters (user's rule, 15/12/2026). The inset is on the
  // start side (left field), which in an RTL paragraph is the right edge, so
  // the block is pushed into the left half.
  // memo and official: inset of half the text width, as in the centre's own
  // letterhead templates (4820 there, at 2 cm side margins).
  // minister: inset 5760, as the user placed it by hand on 6/12/2026.
  // The signing space opens the block.
  // tight (fit step 2, always in minister): no space after the block's lines.
  // keepNext holds the signing space and the block together on one page, as
  // the user set it by hand on 6/12/2026
  const signature = (lines) => [
    ...Array.from({ length: st.sig }, () => blank(true)),
    ...lines.map((t, i) => new Paragraph({
      keepNext: i < lines.length - 1,
      ...P({ alignment: AlignmentType.CENTER, indent: { left: sigIndent } }),
      ...(st.tight ? { spacing: { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO } } : {}),
      children: R(t, headRun),
    })),
  ];

  const copyTo = (entities, title = "صورة عنه إلى") => {
    resetCount();
    const head = new Paragraph({
      ...P({ alignment: START_SIDE }),
      children: R(title, { font: small, size: S_COPY, bold: true,
                           underline: { type: UnderlineType.SINGLE } }),
    });
    // the only dash-marked list in the whole house, and it is deliberate:
    // recipients of a copy are not ranked, so they are not numbered.
    const rows = entities.map((t) => new Paragraph({
      ...P({ alignment: START_SIDE, indent: { left: IND_START, right: 0, hanging: IND_HANG } }),
      children: R("- " + t, { font: small, size: S_COPY }),
    }));
    return [blank(), head, ...rows];
  };

  const doc = (children) =>
    // flat(): closing() gives two paragraphs in minister mode
    makeDoc(children.flat(), { margin,
                        noFooter: mode === "minister" });

  // build is a function that returns the children, so it can be run again at
  // the smaller sizes: L.save(() => [L.addressee(..), ...], "out.docx")
  const save = async (build, path) => {
    const write = () => {
      resetCount();
      return Packer.toBuffer(doc(build())).then((b) => fs.writeFileSync(path, b));
    };
    st.compact = false;
    st.sig = SIG_LINES[0];
    st.tight = minister;
    await write();
    let pages = countPages(path);
    if (pages == null) {
      console.warn("[fit] no Word or LibreOffice to count pages, saved at 14 with 7 signing lines");
    } else {
      // the user's order (6/12/2026); each step is kept once taken
      const steps = [
        () => { if (st.sig <= SIG_LINES[1]) return false; st.sig = SIG_LINES[1]; return true; },
        () => { if (st.tight) return false; st.tight = true; return true; },
        () => { if (st.compact) return false; st.compact = true; return true; },
        () => { if (st.sig <= SIG_LINES[2]) return false; st.sig = SIG_LINES[2]; return true; },
      ];
      for (const step of steps) {
        if (pages <= MAX_PAGES) break;
        if (!step()) continue;
        await write();
        pages = countPages(path) || pages;
      }
      const done = [];
      if (st.tight) done.push("tight signature");
      if (st.compact) done.push("body 13 and attachments 10");
      console.log(`[fit] pages ${pages}, signing lines ${st.sig}`
                  + (done.length ? ", " + done.join(", ") : ""));
    }
    W.report();
    return path;
  };

  return {
    doc, save, addressee, subject, greeting, ref, closing, attachments, signature, copyTo,
    body: (t) => body(t, bodySize()),
    point: (label, text) => li(label, text, bodySize()),
    sub: (label, text) => sub(label, text, bodySize()),
    resetPoints: resetCount,
  };
}

// Page count as the renderer itself lays it out: Word on the user's machine,
// LibreOffice on claude.ai. null when neither is there.
function countPages(path) {
  const { spawnSync } = require("child_process");
  const abs = require("path").resolve(path);
  if (process.platform === "win32") {
    const ps = "$w=New-Object -ComObject Word.Application;$w.Visible=$false;"
      + "$d=$w.Documents.Open('" + abs.replace(/'/g, "''") + "',$false,$true);"
      + "$d.ComputeStatistics(2);$d.Close($false);$w.Quit()";
    const r = spawnSync("powershell", ["-NoProfile", "-Command", ps],
                        { encoding: "utf8", timeout: 180000 });
    const n = parseInt(String(r.stdout || "").trim().split(/\r?\n/).pop(), 10);
    return Number.isFinite(n) ? n : null;
  }
  const os = require("os"), p = require("path");
  const out = fs.mkdtempSync(p.join(os.tmpdir(), "fit-"));
  const shim = "/mnt/skills/public/docx/scripts";
  const r = fs.existsSync(p.join(shim, "office", "soffice.py"))
    ? spawnSync("python3", ["-c",
        "import sys; sys.path.insert(0, sys.argv[1]); from office.soffice import run_soffice; "
        + "run_soffice(['--headless', '--convert-to', 'pdf', '--outdir', sys.argv[2], sys.argv[3]])",
        shim, out, abs], { timeout: 180000 })
    : spawnSync("soffice", ["--headless", "--convert-to", "pdf", "--outdir", out, abs],
                { timeout: 180000 });
  if (r.error) return null;
  const pdf = p.join(out, p.basename(abs).replace(/\.docx$/i, ".pdf"));
  if (!fs.existsSync(pdf)) return null;
  const info = spawnSync("pdfinfo", [pdf], { encoding: "utf8" });
  const m = /Pages:\s+(\d+)/.exec(String(info.stdout || ""));
  if (m) return +m[1];
  const n = (fs.readFileSync(pdf, "latin1").match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  return n || null;
}

function makeDoc(children, opts = {}) {
  return new Document({
    styles: { default: { document: { run: { font: FONT, size: S_BODY, rightToLeft: true } } } },
    sections: [{
      properties: {
        page: { margin: opts.margin || { top: 1440, right: 1440, bottom: 1440, left: 1440 } },
      },
      footers: opts.noFooter ? {} : {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO },
            children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: S_FOOT })],
          })],
        }),
      },
      children,
    }],
  });
}

const save = (doc, path) =>
  Packer.toBuffer(doc).then((b) => {
    fs.writeFileSync(path, b);
    W.report();
  });

module.exports = { R, P, makeDoc, title, h1, h2, body, en, li, sub, table, letter, MONTHS,
                   save, strip, toAr, FONT, accReport, hamzaReport };
