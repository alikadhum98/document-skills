// Minimal English counterpart of the house engine: LTR, one centred title, numbered
// lists only, 3 pt after each paragraph, bare page number in the footer.
const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, Footer, PageNumber, AlignmentType } = require("docx");

const FONT = "Times New Roman";
const S_BODY = 24, S_TITLE = 30, S_H1 = 26, S_H2 = 24;
const AFTER = 60; // 3 pt
let counter = 0;

const run = (text, o = {}) => new TextRun({ text, font: FONT, size: o.size || S_BODY, bold: !!o.bold, italics: !!o.italics });
const P = (children, o = {}) => new Paragraph({ children, spacing: { before: 0, after: AFTER, line: 276 }, alignment: o.align || AlignmentType.JUSTIFIED, indent: o.indent });

function title(t) { counter = 0; return P([run(t, { size: S_TITLE, bold: true })], { align: AlignmentType.CENTER }); }
function h1(t) { counter = 0; return new Paragraph({ children: [run(t, { size: S_H1, bold: true })], spacing: { before: 160, after: AFTER }, keepNext: true }); }
function h2(t) { counter = 0; return new Paragraph({ children: [run(t, { size: S_H2, bold: true, italics: true })], spacing: { before: 100, after: AFTER }, keepNext: true }); }
function body(t) { return P([run(t)], { indent: { firstLine: 360 } }); }
function li(label, text) {
  counter += 1;
  const kids = [run(counter + ". ")];
  if (text == null) kids.push(run(label));
  else kids.push(run(label + ": ", { bold: true }), run(text));
  return P(kids, { align: AlignmentType.LEFT, indent: { left: 567, hanging: 567 } });
}

function makeDoc(children) {
  return new Document({
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 20 })] })] }) },
      children,
    }],
  });
}
const save = (doc, path) => Packer.toBuffer(doc).then((b) => fs.writeFileSync(path, b));

// Guard for the house punctuation rules, in English too.
function check(children, src) {
  const bad = [];
  if (/[;—–"“”‘]/.test(src)) bad.push("forbidden punctuation (semicolon, dash or quotation mark) in text");
  return bad;
}
module.exports = { title, h1, h2, body, li, makeDoc, save, check };
