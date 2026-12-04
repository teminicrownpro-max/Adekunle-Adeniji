// Group 8 stakeholder deck: CFPB Consumer Complaint Database.
// Usage: node build_deck.js figures.json out.pptx
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const F = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const OUT = process.argv[3];

// ---------------------------------------------------------------- theme
const HEX = {
  ink: "14252B", petrol: "0D3B47", white: "FFFFFF", mist: "EEF3F4",
  orange: "E25B2B", teal: "00968C", violet: "6A4FC4", grey: "7E8C91",
  lightTeal: "5CC0B5", slate: "4E5D63", grid: "DDE4E6", line: "C9D3D6",
};
const THEME = {
  name: "Group 8 CFPB",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: HEX.ink, lt1: HEX.white, dk2: HEX.petrol, lt2: HEX.mist,
    accent1: HEX.orange, accent2: HEX.teal, accent3: HEX.violet,
    accent4: HEX.grey, accent5: HEX.lightTeal, accent6: HEX.slate,
    hlink: "00877D", folHlink: HEX.violet,
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.author = "Group 8: Adekunle Adeniji, Kola Bankole";
pres.company = "Fanshawe College";
pres.title = "More Complaints, Less Relief: CFPB Consumer Complaints";
pres.subject = "MGMT 6121 Stakeholder Presentation";
const C = pres.SchemeColor;
const W = 13.333, M = 0.6, CW = W - 2 * M;
const CHART_FONT = "+mn-lt";
const D2DARK = "00776F"; // darker teal so small white text clears 4.5:1

// ---------------------------------------------------------------- helpers
const fmtM = (n) => (n / 1e6).toFixed(2) + "M";
const fmtK = (n) => Math.round(n / 1000).toLocaleString("en-US") + "K";
const fmtK1 = (n) => (n / 1000).toFixed(1) + "K";
const p1 = (v) => v.toFixed(1) + "%";
const year = (y) => F.yearly.find((r) => r.year === y);
const ncr = (y) => F.non_credit_reporting.find((r) => r.year === y);
const fam = F.families_2025;

async function icon(name, color, px = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(fa[name], { color: "#" + color, size: px })
  );
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// A filled circle with a centred icon: the deck's repeating motif.
async function iconCircle(slide, name, x, y, d, fill, iconColor, objName) {
  slide.addShape(pres.shapes.OVAL, {
    x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" },
    objectName: objName + " circle",
  });
  const pad = d * 0.26;
  slide.addImage({
    data: await icon(name, iconColor), x: x + pad, y: y + pad, w: d - 2 * pad, h: d - 2 * pad,
    objectName: objName + " icon", altText: objName,
  });
}

// Section tag above each title, e.g. "DASHBOARD 1 · COMPLAINT LANDSCAPE".
function kicker(slide, text, fill = C.background2, color = C.text2) {
  const w = 0.45 + text.length * 0.108;
  slide.addText(text, {
    shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.16,
    x: M, y: 0.38, w, h: 0.32, fill: { color: fill }, line: { type: "none" },
    fontSize: 11, bold: true, color, charSpacing: 1.5, align: "center", valign: "middle",
    margin: 0, isTextBox: true, objectName: "Section tag",
  });
}

function card(slide, x, y, w, h, fill = C.background2, name = "Card") {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { type: "none" }, objectName: name,
  });
}

function text(slide, t, opts) {
  slide.addText(t, { isTextBox: true, margin: 0, valign: "top", ...opts });
}

// Shared quiet chart styling (axes, labels, gridlines identical on every chart).
function baseChart(extra) {
  return {
    catAxisLabelColor: HEX.ink, valAxisLabelColor: HEX.slate,
    catAxisLabelFontSize: 12, valAxisLabelFontSize: 11,
    catAxisLabelFontFace: CHART_FONT, valAxisLabelFontFace: CHART_FONT,
    dataLabelFontFace: CHART_FONT, dataLabelFontSize: 12, dataLabelColor: HEX.ink,
    legendFontFace: CHART_FONT, legendFontSize: 12, legendColor: HEX.ink,
    catGridLine: { style: "none" }, valGridLine: { color: HEX.grid, size: 0.75 },
    catAxisLineColor: HEX.line, valAxisLineShow: false,
    ...extra,
  };
}

// ---------------------------------------------------------------- layouts
const FOOT = "Group 8  ·  MGMT 6121 Stakeholder Presentation  ·  Data: CFPB Consumer Complaint Database, pulled December 4, 2026";
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: HEX.white },
  margin: [0.5, 0.6, 0.6, 0.6],
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.8, w: CW, h: 0.72,
      fontSize: 34, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: M, y: 1.52, w: CW, h: 0.42,
      fontSize: 16, color: C.text2, valign: "top", margin: 0 }, text: "" } },
    { text: { text: FOOT, options: { x: M, y: 7.02, w: 10.5, h: 0.28, fontSize: 10,
      color: C.accent6, margin: 0, valign: "middle" } } },
  ],
  slideNumber: { x: W - M - 0.6, y: 7.02, w: 0.6, h: 0.28, fontSize: 10, color: HEX.slate, align: "right" },
});
pres.defineSlideMaster({
  title: "DARK",
  background: { color: HEX.petrol },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 1.35, w: 7.4, h: 1.9,
      fontSize: 54, bold: true, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: M, y: 3.3, w: 6.6, h: 0.95,
      fontSize: 20, color: C.background1, valign: "top", margin: 0 }, text: "" } },
  ],
});

function contentSlide(section, title, subtitle) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  if (subtitle) s.addText(subtitle, { placeholder: "body" });
  return s;
}

// ---------------------------------------------------------------- data
const yearly = F.yearly;
const y2019 = year(2019), y2025 = year(2025), y2026 = year(2026);
const growth19_25 = y2025.total / y2019.total;
const crShareOfGrowth = (y2025.credit_reporting - y2019.credit_reporting) / (y2025.total - y2019.total);
const ytdVs2025 = y2026.total / y2025.total - 1;
const crShare = (y) => (100 * y.credit_reporting) / y.total;
const nonCRGrowth = (y2025.other) / (y2019.other);
const bur = F.bureaus;
const b25 = (n) => bur[n].find((r) => r.year === 2025);
const crFam = fam["Credit reporting"];
const crIssues = crFam.top_issues;
const sl = F.student_loans_timely;
const anyRelief = (f) => f.monetary_pct + f.nonmonetary_pct;
const inProg26 = y2026.in_progress / y2026.total;

(async () => {
  // ================================================================ 1 Title
  pres.addSection({ title: "Introduction" });
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Introduction" });
    text(s, "MGMT 6121 BUSINESS INTELLIGENCE  ·  STAKEHOLDER PRESENTATION", {
      x: M, y: 0.6, w: 8, h: 0.35, fontSize: 13, bold: true, color: C.accent5, charSpacing: 1.5,
    });
    s.addText("More Complaints, Less Relief", { placeholder: "title" });
    s.addText(`What ${(F.all_time_total / 1e6).toFixed(1)} million CFPB consumer complaints tell U.S. financial-services leaders`, { placeholder: "body" });

    // Group block
    text(s, "GROUP 8", { x: M, y: 4.75, w: 4, h: 0.32, fontSize: 14, bold: true, color: C.accent5, charSpacing: 1.5 });
    text(s, [
      { text: "Adekunle Adeniji", options: { bold: true, breakLine: true } },
      { text: "Student # 1378471", options: { breakLine: true } },
    ], { x: M, y: 5.15, w: 3.2, h: 0.75, fontSize: 16, color: C.background1, paraSpaceAfter: 2 });
    text(s, [
      { text: "Kola Bankole", options: { bold: true, breakLine: true } },
      { text: "Student # [add number]", options: {} },
    ], { x: M + 3.3, y: 5.15, w: 3.4, h: 0.75, fontSize: 16, color: C.background1, paraSpaceAfter: 2 });
    text(s, "Fanshawe College  ·  December 4, 2026", { x: M, y: 6.3, w: 6, h: 0.32, fontSize: 14, color: C.accent5 });

    // Hero visual: yearly complaint volume, 2012-2025
    const yrs = yearly.filter((r) => r.year <= 2025);
    const cx = 7.75, cy = 2.25, cw = 4.98, ch = 4.2, vmax = 6.0;
    s.addChart(pres.charts.BAR, [{ name: "Complaints (millions)", labels: yrs.map((r) => String(r.year)),
      values: yrs.map((r) => +(r.total / 1e6).toFixed(3)) }], {
      x: cx, y: cy, w: cw, h: ch, barDir: "col", barGapWidthPct: 35,
      chartColors: yrs.map((r) => (r.year === 2025 ? HEX.orange : HEX.lightTeal)),
      catAxisHidden: true, valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: vmax,
      valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false,
      layout: { x: 0, y: 0, w: 1, h: 1 }, objectName: "Complaints per year chart",
      altText: "Column chart of CFPB complaints per year, 2012 to 2025, rising from 72 thousand to 5.44 million.",
    });
    const topY = cy + ch * (1 - y2025.total / 1e6 / vmax);
    text(s, [
      { text: fmtM(y2025.total), options: { bold: true, fontSize: 28, color: C.background1, breakLine: true } },
      { text: "complaints in 2025", options: { fontSize: 13, color: C.accent5 } },
    ], { x: cx + cw - 3.3, y: topY - 0.95, w: 2.95, h: 0.85, align: "right", valign: "bottom" });
    text(s, "2012", { x: cx, y: cy + ch + 0.06, w: 0.8, h: 0.28, fontSize: 12, color: C.accent5 });
    text(s, "2025", { x: cx + cw - 0.8, y: cy + ch + 0.06, w: 0.8, h: 0.28, fontSize: 12, color: C.accent5, align: "right" });

    s.addNotes(`[Adekunle · about 0:20]
Good evening. We are Group 8: I'm Adekunle Adeniji, and this is Kola Bankole. Our presentation is called "More Complaints, Less Relief." We analysed ${(F.all_time_total / 1e6).toFixed(1)} million complaints from the Consumer Financial Protection Bureau to show financial-services leaders where consumers are struggling, and how well companies are responding.`);
  }

  // ================================================================ 2 Agenda
  {
    const s = contentSlide("Introduction", "Agenda", "Our business question: where should companies focus to cut complaints and resolve them better?");
    kicker(s, "INTRODUCTION");
    const items = [
      ["About the data", "Adekunle"],
      ["Key highlights", "Adekunle"],
      ["Dashboard 1: Where complaints come from", "Adekunle"],
      ["Dashboard 2: How companies respond", "Kola"],
      ["Key metrics and recommendations", "Kola"],
      ["Next steps", "Adekunle"],
    ];
    const x0 = M, y0 = 2.3, rowH = 0.7;
    items.forEach(([t, who], i) => {
      const y = y0 + i * rowH;
      s.addText(String(i + 1).padStart(2, "0"), {
        shape: pres.shapes.OVAL, x: x0, y, w: 0.5, h: 0.5,
        fill: { color: i >= 3 && i <= 4 ? C.accent2 : C.text2 }, line: { type: "none" },
        fontSize: 14, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0,
        isTextBox: true, objectName: `Agenda number ${i + 1}`,
      });
      text(s, t, { x: x0 + 0.7, y, w: 5.2, h: 0.5, fontSize: 18, bold: true, color: C.text1, valign: "middle" });
      text(s, who, { x: x0 + 5.9, y, w: 1.3, h: 0.5, fontSize: 14, color: C.accent6, valign: "middle", italic: true });
    });

    // Right: audience + question
    const rx = 8.25, rw = W - M - rx;
    card(s, rx, 2.3, rw, 1.95, C.background2, "Audience card");
    await iconCircle(s, "FaUsers", rx + 0.3, 2.55, 0.6, HEX.petrol, HEX.white, "Audience");
    text(s, "Our stakeholders", { x: rx + 1.1, y: 2.6, w: rw - 1.3, h: 0.4, fontSize: 16, bold: true, color: C.text1 });
    text(s, "Leaders at U.S. banks, lenders, credit bureaus and payment apps, and the regulators who supervise them.",
      { x: rx + 1.1, y: 3.0, w: rw - 1.35, h: 1.1, fontSize: 14, color: C.text1 });
    card(s, rx, 4.5, rw, 1.95, C.background2, "Question card");
    await iconCircle(s, "FaBullseye", rx + 0.3, 4.75, 0.6, HEX.orange, HEX.white, "Answer");
    text(s, "Our answer in brief", { x: rx + 1.1, y: 4.8, w: rw - 1.3, h: 0.4, fontSize: 16, bold: true, color: C.text1 });
    text(s, "Fix credit-report accuracy, make dispute outcomes consistent, and measure relief, not just speed.",
      { x: rx + 1.1, y: 5.2, w: rw - 1.35, h: 1.1, fontSize: 14, color: C.text1 });

    s.addNotes(`[Adekunle · about 0:25]
Our audience today is leaders at U.S. banks, lenders, credit bureaus and payment apps, plus the regulators who supervise them. Our business question is: where should companies focus to cut complaints and resolve them better? Our short answer: fix credit-report accuracy, make dispute outcomes consistent, and measure relief, not just speed.
I'll introduce the data, share our key highlights, and walk through my dashboard on where complaints come from. Kola will then cover how companies respond, the key metrics, and our recommendations. I'll close with next steps.`);
  }

  // ================================================================ 3 Data
  {
    const s = contentSlide("Introduction", `${(F.all_time_total / 1e6).toFixed(1)} million complaints, straight from consumers`,
      "Source, scope and the three steps we took to make the raw data analysis-ready");
    kicker(s, "ABOUT THE DATA");
    // Left: source facts
    const lx = M, lw = 4.6, ly = 2.25, lh = 4.45;
    card(s, lx, ly, lw, lh, C.background2, "Source card");
    await iconCircle(s, "FaDatabase", lx + 0.3, ly + 0.3, 0.6, HEX.petrol, HEX.white, "Source");
    text(s, "CFPB Consumer Complaint Database", { x: lx + 1.1, y: ly + 0.3, w: lw - 1.3, h: 0.65, fontSize: 16, bold: true, color: C.text1, valign: "middle" });
    const facts = [
      ["Publisher", "Consumer Financial Protection Bureau (U.S.), public and updated daily"],
      ["Records", `${F.all_time_total.toLocaleString("en-US")} complaints`],
      ["Coverage", "December 2011 to December 4, 2026"],
      ["Fields used", "Date received, product, issue, company, state, company response, timely response"],
    ];
    let fy = ly + 1.2;
    for (const [k, v] of facts) {
      text(s, [
        { text: k.toUpperCase(), options: { fontSize: 11, bold: true, color: C.accent6, charSpacing: 1, breakLine: true } },
        { text: v, options: { fontSize: 14, color: C.text1 } },
      ], { x: lx + 0.3, y: fy, w: lw - 0.6, h: 0.75 });
      fy += { Publisher: 0.92, Records: 0.68, Coverage: 0.68 }[k] || 0;
    }

    // Right: three prep steps
    const rx = lx + lw + 0.45, rw = W - M - rx;
    const steps = [
      ["FaLayerGroup", "Harmonised products",
        `The CFPB renamed its product categories in 2017 and 2023, leaving ${F.product_labels} labels. We mapped them into 8 consistent product families (appendix).`],
      ["FaCalendarDays", "Set the time frame",
        `Volume trends run from 2012 to December 4, 2026. Response outcomes use 2025, the latest full year: ${Math.round(100 * inProg26)}% of 2026 complaints (${fmtK(y2026.in_progress)}) are still in progress.`],
      ["FaCalculator", "Built rate measures",
        "Share of complaints, growth versus 2019, on-time response rate, and monetary and non-monetary relief rates."],
    ];
    let sy = ly;
    for (const [ic, h, b] of steps) {
      await iconCircle(s, ic, rx, sy + 0.05, 0.6, HEX.teal, HEX.white, h);
      text(s, h, { x: rx + 0.8, y: sy, w: rw - 0.8, h: 0.4, fontSize: 17, bold: true, color: C.text1 });
      text(s, b, { x: rx + 0.8, y: sy + 0.42, w: rw - 0.8, h: 0.8, fontSize: 14, color: C.text1 });
      sy += 1.3;
    }
    // Caveat
    card(s, rx, ly + lh - 0.62, rw, 0.62, C.background2, "Caveat card");
    await iconCircle(s, "FaTriangleExclamation", rx + 0.15, ly + lh - 0.53, 0.44, HEX.orange, HEX.white, "Caveat");
    text(s, "Caveat: complaints are what consumers submit, not verified findings. Volume reflects who files, not company size.",
      { x: rx + 0.75, y: ly + lh - 0.6, w: rw - 0.9, h: 0.58, fontSize: 13, color: C.text1, valign: "middle", italic: true });

    s.addNotes(`[Adekunle · about 0:40]
Our data is the CFPB Consumer Complaint Database, a public U.S. government dataset updated daily. We pulled it on December 4th: ${(F.all_time_total / 1e6).toFixed(1)} million complaints since December 2011.
We took three preparation steps. We mapped ${F.product_labels} product labels, renamed in 2017 and 2023, into 8 product families. We measured outcomes on 2025, because ${Math.round(100 * inProg26)} percent of this year's complaints are still open. And we built rate measures such as on-time response and relief rates.
One caveat: these are consumer submissions, not verified findings.`);
  }

  // ================================================================ 4 Highlights
  {
    const s = contentSlide("Introduction", "Four numbers stakeholders should know", "Complaint volume is surging, while the share of complaints that end in money back is shrinking");
    kicker(s, "KEY HIGHLIGHTS");
    const tiles = [
      ["Dashboard 1", "FaArrowTrendUp", `${Math.round(growth19_25)}×`, "more complaints in 2025 than in 2019",
        `${fmtM(y2025.total)} vs. ${fmtK(y2019.total)}`, HEX.petrol],
      ["Dashboard 1", "FaIdCard", `${Math.round(crShare(y2025))}%`, "of 2025 complaints were about credit reporting",
        `${fmtM(y2025.credit_reporting)} complaints`, HEX.petrol],
      ["Dashboard 2", "FaClock", p1(y2025.timely_pct), "of 2025 complaints were answered on time",
        "Speed is not the problem", HEX.teal],
      ["Dashboard 2", "FaHandHoldingDollar", p1(ncr(2025).monetary_pct), "of complaints outside credit reporting won money back in 2025",
        `Half the 2023 rate of ${p1(ncr(2023).monetary_pct)}`, HEX.teal],
    ];
    const gap = 0.3, tw = (CW - 3 * gap) / 4, ty = 2.3, th = 4.35;
    for (let i = 0; i < 4; i++) {
      const [tag, ic, big, lbl, sub, col] = tiles[i];
      const x = M + i * (tw + gap);
      card(s, x, ty, tw, th, C.background2, `Highlight ${i + 1}`);
      text(s, tag.toUpperCase(), { x: x + 0.3, y: ty + 0.3, w: tw - 0.6, h: 0.3, fontSize: 11, bold: true, color: col === HEX.teal ? D2DARK : C.text2, charSpacing: 1.5 });
      await iconCircle(s, ic, x + 0.3, ty + 0.75, 0.62, col, HEX.white, `Highlight ${i + 1}`);
      text(s, big, { x: x + 0.3, y: ty + 1.55, w: tw - 0.5, h: 0.95, fontSize: 48, bold: true, color: i === 3 ? C.accent1 : C.text1, valign: "middle" });
      text(s, lbl, { x: x + 0.3, y: ty + 2.55, w: tw - 0.55, h: 0.95, fontSize: 16, color: C.text1 });
      text(s, sub, { x: x + 0.3, y: ty + th - 0.7, w: tw - 0.55, h: 0.4, fontSize: 13, color: C.accent6, italic: true });
    }
    s.addNotes(`[Adekunle · about 0:35]
Here are the four numbers to remember. Complaints in 2025 were ${Math.round(growth19_25)} times higher than in 2019. ${Math.round(crShare(y2025))} percent of them were about credit reporting.
On the response side, companies answered ${p1(y2025.timely_pct)} of complaints on time, so speed is not the problem. But outside credit reporting, only ${p1(ncr(2025).monetary_pct)} of complaints won money back in 2025, half the rate of two years earlier.
The first two numbers come from my dashboard; the last two come from Kola's.`);
  }

  // ================================================================ 5 Volume trend
  pres.addSection({ title: "Dashboard 1: Complaint Landscape" });
  {
    const s = contentSlide("Dashboard 1: Complaint Landscape", `Complaints are up ${Math.round(growth19_25)}× since 2019`,
      `Credit reporting drove ${Math.round(100 * crShareOfGrowth)}% of the growth. Complaints per year by product, 2012–2026 (millions)`);
    kicker(s, "DASHBOARD 1  ·  COMPLAINT LANDSCAPE  ·  ADEKUNLE", C.text2, C.background1);
    const labels = yearly.map((r) => (r.year === 2026 ? "2026*" : String(r.year)));
    s.addChart(pres.charts.BAR, [
      { name: "Credit reporting", labels, values: yearly.map((r) => +(r.credit_reporting / 1e6).toFixed(3)) },
      { name: "All other products", labels, values: yearly.map((r) => +(r.other / 1e6).toFixed(3)) },
    ], baseChart({
      x: M - 0.1, y: 2.05, w: 8.6, h: 4.55, barDir: "col", barGrouping: "stacked", barGapWidthPct: 40,
      chartColors: [HEX.orange, HEX.grey], dataBorder: { pt: 1, color: "FFFFFF" },
      valAxisMinVal: 0, valAxisMaxVal: 7, valAxisMajorUnit: 1, valAxisLabelFormatCode: '0"M"',
      catAxisLabelFontSize: 11, showLegend: true, legendPos: "t",
      objectName: "Complaints by product chart",
      altText: "Stacked column chart of complaints per year, credit reporting versus all other products, 2012 to 2026 year to date.",
    }));
    text(s, "*2026 year to date, January 1 to December 4", { x: M, y: 6.62, w: 6, h: 0.28, fontSize: 10, color: C.accent6, italic: true });

    const rx = 9.35, rw = W - M - rx;
    card(s, rx, 2.15, rw, 4.55, C.background2, "Commentary card");
    const stats = [
      [`${fmtK(y2019.total)} → ${fmtM(y2025.total)}`, "complaints per year, 2019 to 2025"],
      [`${Math.round(crShare(y2019))}% → ${Math.round(crShare(y2025))}%`, "share of complaints about credit reporting"],
      [`+${Math.round(100 * ytdVs2025)}%`, `2026 so far (${fmtM(y2026.total)}) vs. all of 2025, with a month to go`],
    ];
    let yy = 2.4;
    for (const [big, lbl] of stats) {
      text(s, big, { x: rx + 0.3, y: yy, w: rw - 0.5, h: 0.55, fontSize: 26, bold: true, color: C.accent1 });
      text(s, lbl, { x: rx + 0.3, y: yy + 0.58, w: rw - 0.5, h: 0.65, fontSize: 14, color: C.text1 });
      yy += 1.45;
    }
    s.addNotes(`[Adekunle · about 0:40]
This is the volume view from my Complaint Landscape dashboard. Orange is credit reporting; grey is every other product combined.
From 2019 to 2025, complaints rose from about ${Math.round(y2019.total / 1000)} thousand to ${(y2025.total / 1e6).toFixed(1)} million, and credit reporting accounts for ${Math.round(100 * crShareOfGrowth)} percent of that growth. Its share went from half of all complaints to ${Math.round(crShare(y2025))} percent.
And 2026 is not slowing down: with a month still to go, complaints are already ${Math.round(100 * ytdVs2025)} percent above all of 2025.`);
  }

  // ================================================================ 6 Concentration
  {
    const share = F.cr_2025_company_share;
    const top3Issues = crIssues.slice(0, 3).reduce((a, r) => a + r[2], 0);
    const top3Co = share.Equifax + share.TransUnion + share.Experian;
    const s = contentSlide("Dashboard 1: Complaint Landscape", "Three issues, three companies",
      `In 2025's ${fmtM(crFam.total)} credit-reporting complaints, ${Math.floor(top3Issues)}% cite three issues and ${Math.round(top3Co)}% name one of three bureaus`);
    kicker(s, "DASHBOARD 1  ·  COMPLAINT LANDSCAPE  ·  ADEKUNLE", C.text2, C.background1);
    const short = {
      "Incorrect information on your report": "Incorrect information",
      "Improper use of your report": "Improper use of report",
      "Problem with a company's investigation into an existing problem": "Problem with investigation",
    };
    const issueVals = crIssues.slice(0, 3).map((r) => r[2] / 100);
    issueVals.push((100 - top3Issues) / 100);
    const issueLabels = crIssues.slice(0, 3).map((r) => short[r[0]]).concat(["All other issues"]);
    const coLabels = ["Equifax", "TransUnion", "Experian", `${F.cr_2025_other_companies.toLocaleString("en-US")} other companies`];
    const coVals = [share.Equifax, share.TransUnion, share.Experian, 100 - top3Co].map((v) => v / 100);
    const half = (CW - 0.5) / 2;
    const charts = [
      ["What consumers report", "Share of credit-reporting complaints by issue", issueLabels, issueVals, [HEX.orange, HEX.grey, HEX.grey, HEX.grey], "FaMagnifyingGlass"],
      ["Who they name", "Share of credit-reporting complaints by company", coLabels, coVals, [HEX.orange, HEX.orange, HEX.orange, HEX.grey], "FaBuildingColumns"],
    ];
    for (let i = 0; i < 2; i++) {
      const [h, sub, labs, vals, cols, ic] = charts[i];
      const x = M + i * (half + 0.5);
      await iconCircle(s, ic, x, 2.2, 0.5, HEX.petrol, HEX.white, h);
      text(s, h, { x: x + 0.65, y: 2.17, w: half - 0.7, h: 0.32, fontSize: 18, bold: true, color: C.text1 });
      text(s, sub, { x: x + 0.65, y: 2.5, w: half - 0.7, h: 0.3, fontSize: 13, color: C.accent6 });
      s.addChart(pres.charts.BAR, [{ name: h, labels: labs, values: vals }], baseChart({
        x, y: 3.0, w: half, h: 3.55, barDir: "bar", barGapWidthPct: 45, chartColors: cols,
        catAxisOrientation: "maxMin", valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 0.75,
        valGridLine: { style: "none" }, catAxisLineShow: false, showLegend: false,
        showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0%", dataLabelFontSize: 14,
        catAxisLabelFontSize: 13, objectName: h + " chart",
        altText: `${h}: ${labs.map((l, j) => `${l} ${(vals[j] * 100).toFixed(1)}%`).join(", ")}.`,
      }));
    }
    s.addNotes(`[Adekunle · about 0:35]
Drilling into the ${(crFam.total / 1e6).toFixed(1)} million credit-reporting complaints from 2025, the picture is very concentrated.
On the left, ${Math.floor(top3Issues)} percent cite just three issues, led by incorrect information on a credit report at ${p1(crIssues[0][2])}. On the right, ${Math.round(top3Co)} percent name one of three companies: Equifax, TransUnion or Experian. The other ${F.cr_2025_other_companies.toLocaleString("en-US")} companies share less than 5 percent.
So the biggest lever for reducing complaints is credit-report accuracy and how disputes are handled.`);
  }

  // ================================================================ 7 Beyond credit reporting
  {
    const g = F.growth_2019_2025;
    const order = Object.entries(g).filter(([k]) => k !== "Credit reporting").sort((a, b) => b[1].multiple - a[1].multiple);
    const s = contentSlide("Dashboard 1: Complaint Landscape", `Outside credit reporting, complaints still grew ${nonCRGrowth.toFixed(1)}×`,
      "Growth in complaints by product family, 2019 to 2025 (2025 volume ÷ 2019 volume)");
    kicker(s, "DASHBOARD 1  ·  COMPLAINT LANDSCAPE  ·  ADEKUNLE", C.text2, C.background1);
    s.addChart(pres.charts.BAR, [{ name: "Growth multiple", labels: order.map(([k]) => k), values: order.map(([, v]) => v.multiple) }], baseChart({
      x: M - 0.1, y: 2.1, w: 7.3, h: 4.55, barDir: "bar", barGapWidthPct: 45,
      chartColors: order.map((_, i) => (i < 2 ? HEX.orange : HEX.grey)),
      catAxisOrientation: "maxMin", valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 20,
      valGridLine: { style: "none" }, catAxisLineShow: false, showLegend: false,
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0.0"×"', dataLabelFontSize: 14,
      catAxisLabelFontSize: 13, objectName: "Growth by product chart",
      altText: "Bar chart of complaint growth from 2019 to 2025 by product family: " + order.map(([k, v]) => `${k} ${v.multiple.toFixed(1)} times`).join(", ") + ".",
    }));
    const mt = fam["Money transfer & crypto"], dc = fam["Debt collection"];
    const fraud = mt.top_issues.find((r) => r[0] === "Fraud or scam")[2];
    const notOwed = dc.top_issues.find((r) => r[0] === "Attempts to collect debt not owed")[2];
    const block = mt.top_companies[0][2], ews = mt.top_companies[1][2];
    const mt26 = year(2026).families["Money transfer & crypto"];
    const rx = 8.0, rw = W - M - rx;
    const cards = [
      ["FaMoneyBillTransfer", "Money transfer & crypto", `${fmtK1(mt.total)} complaints in 2025`, [
        `Block, Inc. ${Math.round(block)}% and Early Warning Services (Zelle) ${Math.round(ews)}%`,
        `${Math.round(fraud)}% cite fraud or a scam`,
        `2026 so far: ${fmtK1(mt26)}, easing from the 2025 peak`]],
      ["FaFileInvoiceDollar", "Debt collection", `${fmtK(dc.total)} complaints in 2025`, [
        `${Math.round(notOwed)}% say the debt is not owed`,
        `Complaints spread across ${dc.companies.toLocaleString("en-US")} companies`]],
    ];
    let cy = 2.15;
    for (const [ic, h, sub, bullets] of cards) {
      const chh = bullets.length === 3 ? 2.45 : 1.95;
      card(s, rx, cy, rw, chh, C.background2, h + " card");
      await iconCircle(s, ic, rx + 0.25, cy + 0.25, 0.55, HEX.orange, HEX.white, h);
      text(s, h, { x: rx + 0.95, y: cy + 0.22, w: rw - 1.1, h: 0.32, fontSize: 17, bold: true, color: C.text1 });
      text(s, sub, { x: rx + 0.95, y: cy + 0.55, w: rw - 1.1, h: 0.3, fontSize: 13, color: C.accent6 });
      text(s, bullets.map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < bullets.length - 1 } })),
        { x: rx + 0.3, y: cy + 0.98, w: rw - 0.5, h: chh - 1.1, fontSize: 14, color: C.text1, paraSpaceAfter: 4 });
      cy += chh + 0.15;
    }
    s.addNotes(`[Adekunle · about 0:35]
But this is not only a credit-reporting story. Outside credit reporting, complaints still grew ${nonCRGrowth.toFixed(1)} times since 2019.
Money transfer and crypto grew almost ${Math.round(order[0][1].multiple)} times, led by Block, the company behind Cash App, and Zelle's operator, Early Warning Services. ${Math.round(fraud)} percent of those complaints involve fraud or a scam, although volume has eased in 2026. Debt collection grew ${order[1][1].multiple.toFixed(0)} times, and ${Math.round(notOwed)} percent of those consumers say they don't owe the debt. Mortgage is the one product that stayed flat.
Kola will now show how companies are responding.`);
  }

  // ================================================================ 8 Speed vs relief
  pres.addSection({ title: "Dashboard 2: Resolution Quality" });
  {
    const s = contentSlide("Dashboard 2: Resolution Quality", "Answered on time, but rarely with money back",
      "Share of complaints closed with monetary relief, 2012–2025");
    kicker(s, "DASHBOARD 2  ·  RESOLUTION QUALITY  ·  KOLA", D2DARK, C.background1);
    const yrs = F.non_credit_reporting.map((r) => String(r.year));
    const allVals = F.yearly.filter((r) => r.year <= 2025).map((r) => r.monetary_pct / 100);
    const ncrVals = F.non_credit_reporting.map((r) => r.monetary_pct / 100);
    const cx = M - 0.1, cy = 2.05, cw = 8.6, ch = 4.6;
    const L = { x: 0.08, y: 0.12, w: 0.7, h: 0.76 }, vmax = 0.1;
    s.addChart(pres.charts.LINE, [
      { name: "Excluding credit reporting", labels: yrs, values: ncrVals },
      { name: "All complaints", labels: yrs, values: allVals },
    ], baseChart({
      x: cx, y: cy, w: cw, h: ch, chartColors: [HEX.orange, HEX.grey], lineSize: 2.5,
      lineDataSymbol: "circle", lineDataSymbolSize: 7, valAxisMinVal: 0, valAxisMaxVal: vmax,
      valAxisMajorUnit: 0.02, valAxisLabelFormatCode: "0%", catAxisLabelFontSize: 11,
      showLegend: true, legendPos: "t", layout: L, objectName: "Monetary relief trend chart",
      altText: `Line chart of monetary relief rate 2012 to 2025. Excluding credit reporting: ${p1(ncr(2012).monetary_pct)} in 2012, ${p1(ncr(2023).monetary_pct)} in 2023, ${p1(ncr(2025).monetary_pct)} in 2025. All complaints: ${p1(year(2012).monetary_pct)} in 2012 to ${p1(y2025.monetary_pct)} in 2025.`,
    }));
    const n = yrs.length, xEnd = cx + cw * (L.x + L.w * ((n - 0.5) / n));
    const yAt = (v) => cy + ch * (L.y + L.h * (1 - v / vmax));
    text(s, [{ text: p1(ncr(2025).monetary_pct), options: { bold: true, breakLine: true } }, { text: "excl. credit reporting" }],
      { x: xEnd + 0.18, y: yAt(ncrVals[n - 1]) - 0.32, w: 1.75, h: 0.6, fontSize: 13, color: C.text1 });
    text(s, [{ text: p1(y2025.monetary_pct), options: { bold: true, breakLine: true } }, { text: "all complaints" }],
      { x: xEnd + 0.18, y: yAt(allVals[n - 1]) - 0.42, w: 1.75, h: 0.6, fontSize: 13, color: C.text1 });

    const rx = 9.35, rw = W - M - rx;
    card(s, rx, 2.15, rw, 4.55, C.background2, "Commentary card");
    const stats = [
      [p1(y2025.timely_pct), "of 2025 complaints were answered on time: speed is solved", C.accent2],
      [`${p1(ncr(2023).monetary_pct)} → ${p1(ncr(2025).monetary_pct)}`, "money back outside credit reporting: halved since 2023", C.accent1],
      [`${p1(year(2012).monetary_pct)} → ${p1(y2025.monetary_pct)}`, "money-back rate across all complaints, 2012 to 2025", C.text1],
    ];
    let yy = 2.4;
    for (const [big, lbl, col] of stats) {
      text(s, big, { x: rx + 0.3, y: yy, w: rw - 0.5, h: 0.55, fontSize: 26, bold: true, color: col });
      text(s, lbl, { x: rx + 0.3, y: yy + 0.58, w: rw - 0.5, h: 0.75, fontSize: 14, color: C.text1 });
      yy += 1.45;
    }
    s.addNotes(`[Kola · about 0:40]
Thank you, Adekunle. My Resolution Quality dashboard looks at what happens after a complaint is filed.
First, speed: in 2025, ${p1(y2025.timely_pct)} of complaints got a timely response. Outcomes are a different story. This chart shows the share of complaints closed with money back. The grey line, all complaints, fell from ${p1(year(2012).monetary_pct)} in 2012 to under half a percent, partly because credit-reporting complaints rarely involve money.
So the orange line removes credit reporting. It held at around 8 percent for a decade, then halved to ${p1(ncr(2025).monetary_pct)} between 2023 and 2025.`);
  }

  // ================================================================ 9 Relief by product
  {
    const order = Object.entries(fam).sort((a, b) => anyRelief(b[1]) - anyRelief(a[1]));
    const s = contentSlide("Dashboard 2: Resolution Quality", "Relief depends on what you complain about",
      "Share of 2025 complaints closed with any relief (money back or a fix, such as a corrected report), by product family");
    kicker(s, "DASHBOARD 2  ·  RESOLUTION QUALITY  ·  KOLA", D2DARK, C.background1);
    s.addChart(pres.charts.BAR, [{ name: "Closed with relief", labels: order.map(([k]) => k), values: order.map(([, v]) => anyRelief(v) / 100) }], baseChart({
      x: M - 0.1, y: 2.1, w: 8.4, h: 4.1, barDir: "bar", barGapWidthPct: 45,
      chartColors: order.map(([, v]) => (anyRelief(v) < 5 ? HEX.orange : HEX.grey)),
      catAxisOrientation: "maxMin", valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 0.55,
      valGridLine: { style: "none" }, catAxisLineShow: false, showLegend: false,
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0%", dataLabelFontSize: 14,
      catAxisLabelFontSize: 13, objectName: "Relief by product chart",
      altText: "Bar chart of 2025 relief rate by product family: " + order.map(([k, v]) => `${k} ${p1(anyRelief(v))}`).join(", ") + ".",
    }));
    const cards = fam["Credit & prepaid cards"], bank = fam["Bank accounts"];
    text(s, [
      { text: "Orange: under 5% relief.  ", options: { bold: true, color: C.accent1 } },
      { text: `Money back is concentrated in cards (${p1(cards.monetary_pct)}) and bank accounts (${p1(bank.monetary_pct)}); every other product is under 2.5%.`, options: { color: C.text1 } },
    ], { x: M, y: 6.25, w: 8.2, h: 0.55, fontSize: 13 });

    const stl = fam["Student loans"];
    const rx = 9.15, rw = W - M - rx;
    card(s, rx, 2.15, rw, 4.6, C.background2, "Student loan card");
    await iconCircle(s, "FaUserGraduate", rx + 0.3, 2.4, 0.6, HEX.orange, HEX.white, "Student loans");
    text(s, "Spotlight: student loans", { x: rx + 1.05, y: 2.45, w: rw - 1.2, h: 0.5, fontSize: 17, bold: true, color: C.text1, valign: "middle" });
    text(s, `${Math.round(sl["2025"].timely_pct)}%`, { x: rx + 0.3, y: 3.2, w: rw - 0.5, h: 0.75, fontSize: 44, bold: true, color: C.accent1 });
    text(s, `answered on time in 2025, down from ${Math.round(sl["2019"].timely_pct)}% in 2019`, { x: rx + 0.3, y: 3.95, w: rw - 0.5, h: 0.6, fontSize: 14, color: C.text1 });
    text(s, p1(anyRelief(stl)), { x: rx + 0.3, y: 4.65, w: rw - 0.5, h: 0.6, fontSize: 30, bold: true, color: C.accent1 });
    text(s, "of complaints closed with any relief", { x: rx + 0.3, y: 5.25, w: rw - 0.5, h: 0.35, fontSize: 14, color: C.text1 });
    text(s, `${fmtK1(stl.total)} complaints; MOHELA and Nelnet account for ${Math.round(stl.top_companies[0][2] + stl.top_companies[1][2])}%`,
      { x: rx + 0.3, y: 5.8, w: rw - 0.5, h: 0.7, fontSize: 13, color: C.accent6, italic: true });
    const mtR = anyRelief(fam["Money transfer & crypto"]), mgR = anyRelief(fam["Mortgage"]);
    s.addNotes(`[Kola · about 0:35]
Relief also depends heavily on the product. This is the share of 2025 complaints closed with any relief: money back, or a fix such as a corrected credit report.
Credit reporting and credit cards are highest. The orange bars are the gaps: money transfer at ${p1(mtR)}, even though many of those complaints are about fraud; mortgage at ${p1(mgR)}; and student loans at just ${p1(anyRelief(stl))}.
Student loans also stand out for speed: only ${Math.round(sl["2025"].timely_pct)} percent were answered on time in 2025, down from ${Math.round(sl["2019"].timely_pct)} percent in 2019.`);
  }

  // ================================================================ 10 Bureaus
  {
    const s = contentSlide("Dashboard 2: Resolution Quality", "Same complaints, different outcomes",
      "Share of complaints naming each bureau that were closed with non-monetary relief (such as a corrected report), 2022–2025");
    kicker(s, "DASHBOARD 2  ·  RESOLUTION QUALITY  ·  KOLA", D2DARK, C.background1);
    const names = ["Equifax", "Experian", "TransUnion"];
    const cols = [HEX.teal, HEX.orange, HEX.violet];
    const yrs = ["2022", "2023", "2024", "2025"];
    const cx = M - 0.1, cy = 2.1, cw = 7.0, ch = 4.6, L = { x: 0.1, y: 0.12, w: 0.6, h: 0.76 };
    s.addChart(pres.charts.LINE, names.map((nm) => ({ name: nm, labels: yrs, values: bur[nm].map((r) => r.nonmonetary_pct / 100) })), baseChart({
      x: cx, y: cy, w: cw, h: ch, chartColors: cols, lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 8,
      valAxisMinVal: 0, valAxisMaxVal: 1, valAxisMajorUnit: 0.25, valAxisLabelFormatCode: "0%",
      showLegend: true, legendPos: "t", layout: L, objectName: "Bureau relief trend chart",
      altText: "Line chart of non-monetary relief rate by bureau, 2022 to 2025. " + names.map((nm) => `${nm}: ` + bur[nm].map((r) => `${r.year} ${p1(r.nonmonetary_pct)}`).join(", ")).join(". ") + ".",
    }));
    const xEnd = cx + cw * (L.x + L.w * (3.5 / 4));
    const yAt = (v) => cy + ch * (L.y + L.h * (1 - v / 100));
    const tu = b25("TransUnion").nonmonetary_pct, eq = b25("Equifax").nonmonetary_pct, ex = b25("Experian").nonmonetary_pct;
    text(s, [
      { text: `TransUnion ${p1(tu)}`, options: { bold: true, breakLine: true } },
      { text: `Equifax ${p1(eq)}`, options: { bold: true } },
    ], { x: xEnd + 0.2, y: yAt((tu + eq) / 2) - 0.3, w: 1.9, h: 0.6, fontSize: 13, color: C.text1, valign: "middle" });
    text(s, `Experian ${p1(ex)}`, { x: xEnd + 0.2, y: yAt(ex) - 0.38, w: 1.9, h: 0.3, fontSize: 13, bold: true, color: C.text1, valign: "middle" });

    // Right: issue mix table (issues as rows, bureaus as columns)
    const rx = 7.7, rw = W - M - rx;
    card(s, rx, 2.15, rw, 4.55, C.background2, "Issue mix card");
    await iconCircle(s, "FaScaleBalanced", rx + 0.25, 2.35, 0.55, HEX.petrol, HEX.white, "Issue mix");
    text(s, "Their complaints look the same", { x: rx + 0.95, y: 2.33, w: rw - 1.1, h: 0.32, fontSize: 17, bold: true, color: C.text1 });
    text(s, "Share of each bureau's 2025 complaints", { x: rx + 0.95, y: 2.66, w: rw - 1.1, h: 0.3, fontSize: 13, color: C.accent6 });
    const iss = [["Incorrect information on your report", "Incorrect information"], ["Improper use of your report", "Improper use"],
      ["Problem with a company's investigation into an existing problem", "Investigation problem"]];
    const bn = ["Equifax", "TransUnion", "Experian"];
    const hdr = (t, al = "center") => ({ text: t, options: { bold: true, fontSize: 11, color: HEX.slate, align: al } });
    const rows = [[hdr("Issue", "left"), ...bn.map((n) => hdr(n))]];
    for (const [k, lbl] of iss) rows.push([{ text: lbl, options: { fontSize: 13, color: HEX.ink, align: "left" } },
      ...bn.map((n) => ({ text: p1(b25(n).issues[k]), options: { fontSize: 13, color: HEX.ink, align: "center" } }))]);
    rows.push([{ text: "Closed with relief", options: { fontSize: 13, bold: true, color: HEX.ink, align: "left", fill: { color: "FDEDE7" } } },
      ...bn.map((n) => ({ text: p1(b25(n).nonmonetary_pct), options: { fontSize: 13, bold: true, color: n === "Experian" ? "C2410C" : HEX.ink, align: "center", fill: { color: "FDEDE7" } } }))]);
    const tw = rw - 0.5;
    s.addTable(rows, {
      x: rx + 0.25, y: 3.15, w: tw, colW: [tw - 3 * 0.86, 0.86, 0.86, 0.86],
      rowH: 0.4, fontFace: "Calibri", margin: [0.03, 0.06, 0.03, 0.06],
      border: { type: "solid", pt: 0.75, color: HEX.line }, fill: { color: "FFFFFF" }, valign: "middle",
      objectName: "Issue mix table",
    });
    text(s, `In 2025, Equifax and TransUnion closed about ${Math.round((eq + tu) / 2)}% of complaints with relief; Experian closed ${p1(ex)}, down from ${p1(bur.Experian[0].nonmonetary_pct)} in 2022.`,
      { x: rx + 0.25, y: 5.45, w: rw - 0.5, h: 1.1, fontSize: 14, color: C.text1 });
    s.addNotes(`[Kola · about 0:40]
The most surprising finding is in the three credit bureaus. The table on the right shows their complaints are almost identical: about 58 percent incorrect information, 22 percent improper use, and 17 percent investigation problems.
Yet their outcomes are completely different, and they change from year to year. In 2025, Equifax and TransUnion closed about ${Math.round((eq + tu) / 2)} percent of complaints with relief, while Experian closed just ${p1(ex)}, down from ${Math.round(bur.Experian[0].nonmonetary_pct)} percent in 2022.
Same complaints, different outcomes: that points to inconsistent dispute handling.`);
  }

  // ================================================================ 11 Dashboards + key metrics
  pres.addSection({ title: "Recommendations" });
  {
    const s = contentSlide("Recommendations", "Two dashboards, one view of complaint health",
      "The eight key metrics we recommend stakeholders track every month");
    kicker(s, "KEY METRICS");
    const top3All = (100 * y2025.big3) / y2025.total;
    const panels = [
      ["Dashboard 1  ·  Complaint Landscape", "Adekunle Adeniji", HEX.petrol, [
        [fmtM(y2025.total), "complaints, 2025"], [`${Math.round(growth19_25)}×`, "growth vs. 2019"],
        [`${Math.round(crShare(y2025))}%`, "credit reporting"], [`${Math.round(top3All)}%`, "name a big-3 bureau"]],
        [["FaChartColumn", "Volume by product, 2012–2026"], ["FaChartBar", "Top issues and companies"], ["FaArrowTrendUp", "Growth by product"]]],
      ["Dashboard 2  ·  Resolution Quality", "Kola Bankole", HEX.teal, [
        [p1(y2025.timely_pct), "answered on time"], [p1(y2025.monetary_pct), "money back, all"],
        [p1(ncr(2025).monetary_pct), "money back, excl. credit reporting"], [`${Math.round(sl["2025"].timely_pct)}%`, "student loans on time"]],
        [["FaChartLine", "Relief rate over time"], ["FaChartBar", "Relief by product"], ["FaScaleBalanced", "Outcomes by bureau"]]],
    ];
    const pw = (CW - 0.4) / 2, py = 2.15, ph = 3.85;
    for (let i = 0; i < 2; i++) {
      const [title, owner, col, kpis, views] = panels[i];
      const x = M + i * (pw + 0.4);
      card(s, x, py, pw, ph, C.background2, title + " panel");
      // dashboard header strip, drawn as part of the dashboard mock-up
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.2, y: py + 0.2, w: pw - 0.4, h: 0.55, rectRadius: 0.08,
        fill: { color: col }, line: { type: "none" }, objectName: title + " header" });
      text(s, title, { x: x + 0.4, y: py + 0.2, w: pw - 2.6, h: 0.55, fontSize: 15, bold: true, color: C.background1, valign: "middle" });
      text(s, owner, { x: x + pw - 2.4, y: py + 0.2, w: 2.0, h: 0.55, fontSize: 13, color: C.background1, valign: "middle", align: "right", italic: true });
      const kw = (pw - 0.4 - 3 * 0.15) / 4;
      kpis.forEach(([v, l], j) => {
        const kx = x + 0.2 + j * (kw + 0.15);
        card(s, kx, py + 0.95, kw, 1.25, "FFFFFF", `KPI ${l}`);
        text(s, v, { x: kx + 0.1, y: py + 1.03, w: kw - 0.2, h: 0.5, fontSize: 22, bold: true, color: j === 2 && i === 1 ? C.accent1 : C.text1, align: "center", valign: "middle" });
        text(s, l, { x: kx + 0.08, y: py + 1.55, w: kw - 0.16, h: 0.6, fontSize: 11, color: C.accent6, align: "center" });
      });
      const vw = (pw - 0.4 - 2 * 0.15) / 3;
      for (let j = 0; j < 3; j++) {
        const [ic, lbl] = views[j];
        const vx = x + 0.2 + j * (vw + 0.15), vy = py + 2.4;
        card(s, vx, vy, vw, 1.25, "FFFFFF", `View ${lbl}`);
        s.addImage({ data: await icon(ic, j === 0 ? HEX.orange : HEX.grey), x: vx + vw / 2 - 0.25, y: vy + 0.15, w: 0.5, h: 0.5, objectName: lbl + " icon", altText: lbl });
        text(s, lbl, { x: vx + 0.08, y: vy + 0.72, w: vw - 0.16, h: 0.48, fontSize: 11, color: C.text1, align: "center" });
      }
    }
    // shared design system
    const chips = [
      ["FaFilter", "Shared filters: year, product family, company, state"],
      ["FaPalette", "One colour rule: orange = act on it, grey = context"],
    ];
    const chw = (CW - 0.4) / 2;
    for (let j = 0; j < 2; j++) {
      const x = M + j * (chw + 0.4);
      await iconCircle(s, chips[j][0], x, 6.2, 0.5, HEX.petrol, HEX.white, chips[j][1]);
      text(s, chips[j][1], { x: x + 0.65, y: 6.2, w: chw - 0.7, h: 0.5, fontSize: 14, color: C.text1, valign: "middle" });
    }
    s.addNotes(`[Kola · about 0:30]
Here is how our two dashboards fit together. Adekunle's Complaint Landscape shows where complaints come from; my Resolution Quality dashboard shows what happens to them.
They share the same filters for year, product family, company and state, and one colour rule: orange marks something to act on, and grey is context.
These eight KPIs are the metrics we recommend stakeholders track every month.`);
  }

  // ================================================================ 12 Recommendations
  {
    const s = contentSlide("Recommendations", "Four moves for stakeholders", "Each recommendation targets a gap our dashboards exposed");
    kicker(s, "RECOMMENDATIONS");
    const incorrect = crIssues[0][1];
    const ex = b25("Experian").nonmonetary_pct, tu = b25("TransUnion").nonmonetary_pct;
    const dc = fam["Debt collection"];
    const notOwed = dc.top_issues.find((r) => r[0] === "Attempts to collect debt not owed")[2];
    const recs = [
      ["FaBullseye", "1  Fix report accuracy at the source",
        `${fmtM(incorrect)} complaints in 2025 (${Math.round((100 * incorrect) / y2025.total)}% of all complaints) cited incorrect information on a credit report.`,
        "Credit bureaus and the lenders, banks and collectors that supply their data"],
      ["FaScaleBalanced", "2  Make dispute outcomes consistent",
        `For the same issues, relief ranged from ${p1(ex)} to ${p1(tu)} across the three bureaus in 2025.`,
        "Bureau dispute teams, with CFPB supervisors reviewing the gap"],
      ["FaUserGraduate", "3  Close gaps where complaints grow",
        `Student-loan servicers answered ${Math.round(sl["2025"].timely_pct)}% on time; ${Math.round(notOwed)}% of debt-collection complaints dispute that the debt is owed.`,
        "Loan servicers, debt collectors and payment apps"],
      ["FaGaugeHigh", "4  Measure outcomes, not just speed",
        `${p1(y2025.timely_pct)} of complaints get a timely reply, yet the money-back rate outside credit reporting halved since 2023.`,
        "Customer-experience and compliance leaders: add relief rate to the scorecard"],
    ];
    const gw = (CW - 0.4) / 2, gh = 2.2;
    for (let i = 0; i < 4; i++) {
      const [ic, h, ev, who] = recs[i];
      const x = M + (i % 2) * (gw + 0.4), y = 2.15 + Math.floor(i / 2) * (gh + 0.3);
      card(s, x, y, gw, gh, C.background2, `Recommendation ${i + 1}`);
      await iconCircle(s, ic, x + 0.3, y + 0.3, 0.62, i < 2 ? HEX.petrol : HEX.orange, HEX.white, h);
      text(s, h, { x: x + 1.1, y: y + 0.3, w: gw - 1.3, h: 0.62, fontSize: 18, bold: true, color: C.text1, valign: "middle" });
      text(s, ev, { x: x + 1.1, y: y + 1.0, w: gw - 1.35, h: 0.72, fontSize: 14, color: C.text1 });
      text(s, [{ text: "Who: ", options: { bold: true } }, { text: who }], { x: x + 1.1, y: y + 1.72, w: gw - 1.35, h: 0.36, fontSize: 12, color: C.accent6 });
    }
    s.addNotes(`[Kola · about 0:50]
Based on this, we recommend four moves.
One: fix report accuracy at the source. Incorrect information alone drove ${fmtM(incorrect)} complaints, about half of everything filed in 2025, so the bureaus and the lenders that supply their data have the biggest lever.
Two: make dispute outcomes consistent across the bureaus, with supervisors reviewing why relief ranges from under 1 percent to ${Math.round(tu)} percent.
Three: close service gaps where complaints are growing: student-loan response times, debt collectors verifying debts before collecting, and payment apps handling fraud.
Four: measure outcomes, not just speed, by adding relief rate to the scorecard.
Adekunle will close.`);
  }

  // ================================================================ 13 Next steps & close
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Recommendations" });
    text(s, "NEXT STEPS", { x: M, y: 0.6, w: 5, h: 0.35, fontSize: 13, bold: true, color: C.accent5, charSpacing: 1.5 });
    text(s, "Where we take this next", { x: M, y: 1.0, w: 7.2, h: 0.75, fontSize: 34, bold: true, color: C.background1, fontFace: "Cambria", valign: "middle" });
    const steps = [
      ["FaArrowsRotate", "Refresh monthly", `Re-check 2026 outcomes as the ${fmtK(y2026.in_progress)} open complaints close.`],
      ["FaMapLocationDot", "Compare fairly", "Adjust for size: complaints per 100,000 residents and per customer."],
      ["FaComments", "Find root causes", "Run text analysis on consumers' written complaint narratives."],
      ["FaClock", "Pilot one fix", "Track student-loan response times weekly with the largest servicers."],
    ];
    let y = 2.2;
    for (const [ic, h, b] of steps) {
      await iconCircle(s, ic, M, y, 0.6, HEX.teal, HEX.white, h);
      text(s, h, { x: M + 0.8, y: y - 0.02, w: 6.3, h: 0.36, fontSize: 18, bold: true, color: C.background1 });
      text(s, b, { x: M + 0.8, y: y + 0.36, w: 6.6, h: 0.6, fontSize: 14, color: C.accent5 });
      y += 1.2;
    }
    // Close
    const rx = 8.35, rw = W - M - rx;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: 1.0, w: rw, h: 5.6, rectRadius: 0.15, fill: { color: HEX.white, transparency: 92 }, line: { type: "none" }, objectName: "Close panel" });
    text(s, "Thank you", { x: rx + 0.4, y: 1.5, w: rw - 0.8, h: 0.9, fontSize: 44, bold: true, color: C.background1, fontFace: "Cambria" });
    text(s, "Questions?", { x: rx + 0.4, y: 2.4, w: rw - 0.8, h: 0.6, fontSize: 26, color: C.accent1, bold: true });
    text(s, [
      { text: "More complaints, less relief,", options: { breakLine: true } },
      { text: "and clear places to act." },
    ], { x: rx + 0.4, y: 3.35, w: rw - 0.8, h: 0.8, fontSize: 16, color: C.background1, italic: true });
    text(s, [
      { text: "Group 8", options: { bold: true, color: C.accent5, breakLine: true } },
      { text: "Adekunle Adeniji", options: { breakLine: true } },
      { text: "Kola Bankole" },
    ], { x: rx + 0.4, y: 5.0, w: rw - 0.8, h: 1.2, fontSize: 16, color: C.background1, paraSpaceAfter: 2 });
    s.addNotes(`[Adekunle · about 0:25]
Our next steps: refresh the dashboards monthly as this year's open complaints close; compare states and companies fairly by adjusting for size; use text analysis on consumers' written narratives to find root causes; and pilot weekly tracking of student-loan response times.
In short: more complaints, less relief, and clear places to act. Thank you. We're happy to take your questions.`);
  }

  // ================================================================ 14 Appendix: mapping
  pres.addSection({ title: "Appendix" });
  {
    const s = contentSlide("Appendix", "Appendix: how we grouped the 21 product labels", `CFPB product labels (years they appear) mapped to our 8 product families; "Other financial service" (${F.yearly.reduce((a, r) => a + (r.families.Other || 0), 0).toLocaleString("en-US")} complaints) stays as Other`);
    kicker(s, "APPENDIX");
    const map = F.product_map;
    const famOrder = ["Credit reporting", "Debt collection", "Credit & prepaid cards", "Bank accounts", "Money transfer & crypto", "Vehicle & personal loans", "Mortgage", "Student loans", "Other"];
    const groups = famOrder.map((f) => [f, map.filter((m) => m.family === f)]).filter(([, l]) => l.length);
    const left = groups.slice(0, 4), right = groups.slice(4);
    const mk = (gs) => {
      const rows = [[
        { text: "Family", options: { bold: true, color: HEX.white, fill: { color: HEX.petrol } } },
        { text: "CFPB product label (years)", options: { bold: true, color: HEX.white, fill: { color: HEX.petrol } } },
      ]];
      for (const [f, labs] of gs) {
        labs.forEach((l, i) => rows.push([
          i === 0 ? { text: f, options: { bold: true, rowspan: labs.length, valign: "middle" } } : null,
          { text: `${l.label} (${l.years})` },
        ].filter(Boolean)));
      }
      return rows;
    };
    const tw = (CW - 0.4) / 2;
    for (const [j, gs] of [[0, left], [1, right]]) {
      s.addTable(mk(gs), { x: M + j * (tw + 0.4), y: 2.15, w: tw, colW: [1.75, tw - 1.75], fontSize: 11, color: HEX.ink,
        fontFace: "Calibri", border: { type: "solid", pt: 0.5, color: HEX.line }, margin: [0.03, 0.06, 0.03, 0.06],
        valign: "middle", objectName: `Product mapping table ${j + 1}` });
    }
  }

  // ================================================================ 15 References
  {
    const s = contentSlide("Appendix", "Sources", null);
    kicker(s, "APPENDIX");
    const refs = [
      "Consumer Financial Protection Bureau. (2026). Consumer complaint database [Data set]. Retrieved December 4, 2026, from https://www.consumerfinance.gov/data-research/consumer-complaints/",
      "Fanshawe College. (2026). MGMT6121 Business Intelligence: Final project overview and stakeholder presentation [Course materials]. FanshaweOnline.",
      "Few, S. (2013). Information dashboard design: Displaying data for at-a-glance monitoring (2nd ed.). Analytics Press.",
      "Knaflic, C. N. (2015). Storytelling with data: A data visualization guide for business professionals. Wiley.",
    ];
    text(s, refs.map((r, i) => ({ text: r, options: { breakLine: i < refs.length - 1, indentLevel: 0 } })),
      { x: M, y: 1.75, w: CW, h: 3.0, fontSize: 14, color: C.text1, paraSpaceAfter: 10 });
    card(s, M, 4.3, CW, 1.75, C.background2, "Method note");
    text(s, [
      { text: "Method notes", options: { bold: true, fontSize: 15, breakLine: true } },
      { text: "Figures were aggregated from the CFPB complaint search API on December 4, 2026 and recreated as native charts for this deck. Rates use the company-response and timely-response fields; \"relief\" combines \"Closed with monetary relief\" and \"Closed with non-monetary relief\". Bureau figures cover every complaint naming that company. 2026 is year to date, and excluded from outcome rates because 9% of its complaints were still in progress.", options: { fontSize: 13 } },
    ], { x: M + 0.3, y: 4.45, w: CW - 0.6, h: 1.5, color: C.text1 });
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch((e) => { console.error(e); process.exit(1); });
