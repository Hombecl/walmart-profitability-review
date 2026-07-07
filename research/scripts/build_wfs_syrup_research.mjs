import fs from "node:fs/promises";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = "/Users/homanyeung/Documents/ETH/product-research/outputs/wfs-syrup-research";
const baseUrl = "https://www.webstaurantstore.com";

const searchUrls = [
  "https://www.webstaurantstore.com/search/torani-sugar-free-syrup.html",
  "https://www.webstaurantstore.com/search/torani-syrup.html",
  "https://www.webstaurantstore.com/search/monin-syrup.html",
  "https://www.webstaurantstore.com/search/monin-sugar-free-syrup.html",
  "https://www.webstaurantstore.com/search/davinci-syrup.html",
  "https://www.webstaurantstore.com/search/davinci-sugar-free-syrup.html",
  "https://www.webstaurantstore.com/search/1883-syrup.html",
  "https://www.webstaurantstore.com/search/coffee-syrup.html",
];

const walmartComps = [
  {
    match: ["torani", "sugar-free", "belgian cookie"],
    title: "Torani Sugar Free Belgian Cookie Syrup 750 ml Glass Bottles - Single Pack",
    price: 14.97,
    reviews: 6,
    source: "https://www.walmart.com/ip/Torani-Sugar-Free-Belgian-Cookie-Syrup-750-ml-Glass-Bottles-Single-Pack/219634140",
    note: "Public Walmart snippet; variant visible, out-of-stock status may change.",
  },
  {
    match: ["torani", "sugar-free", "watermelon"],
    title: "Torani Sugar Free Watermelon Syrup 750 ml Glass Bottles - Single Pack",
    price: 16.99,
    reviews: 9,
    source: "https://www.walmart.com/ip/Torani-Sugar-Free-Watermelon-Syrup-750-ml-Glass-Bottles-Single-Pack/5089071196",
    note: "Public Walmart snippet.",
  },
  {
    match: ["torani", "sugar-free", "strawberry"],
    title: "Torani Sugar Free Strawberry Flavouring Syrup, 1 Liter + Gold Pump",
    price: 22.99,
    reviews: 4,
    source: "https://www.walmart.com/ip/Torani-Sugar-Free-Strawberry-Flavouring-Syrup-1-Liter-Gold-Pump/17553851816",
    note: "Includes pump; add pump/prep cost if supplier SKU does not include pump.",
  },
  {
    match: ["monin", "vanilla", "1 liter"],
    title: "Monin Vanilla Syrup with Pure Madagascar Vanilla, 1 Liter",
    price: 20.29,
    reviews: 4,
    source: "https://www.walmart.com/c/kp/monin-syrup-vegan",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["monin", "organic", "vanilla"],
    title: "Monin Organic Vanilla Syrup, 750 Milliliters",
    price: 18.19,
    reviews: 6,
    source: "https://www.walmart.com/c/kp/monin-syrup-vegan",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["monin", "passion fruit"],
    title: "Monin Passion Fruit Syrup, 750ml",
    price: 20.99,
    reviews: 92,
    source: "https://www.walmart.com/c/kp/monin-syrup-vegan",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["monin", "butter pecan"],
    title: "Monin Butter Pecan Syrup, 750 ml",
    price: 16.99,
    reviews: null,
    source: "https://www.walmart.com/c/kp/monin-syrup-vegan",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["monin", "dark chocolate", "750"],
    title: "Monin Dark Chocolate Syrup, 750 ml",
    price: 10.48,
    reviews: 92,
    source: "https://www.walmart.com/c/kp/monin-syrup-vegan",
    note: "Public Walmart category snippet; sale price, check if durable.",
  },
  {
    match: ["monin", "sugar free", "caramel"],
    title: "Monin Sugar Free Caramel Syrup, 1 Liter",
    price: 18.76,
    reviews: null,
    source: "https://www.walmart.com/c/kp/monin-syrup-coffee",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["monin", "sugar free", "french vanilla"],
    title: "Monin Sugar Free French Vanilla Syrup, 1 Liter",
    price: 18.99,
    reviews: null,
    source: "https://www.walmart.com/c/kp/monin-syrup-coffee",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["monin", "salted caramel"],
    title: "Monin Salted Caramel Syrup, 1 Liter",
    price: 18.99,
    reviews: null,
    source: "https://www.walmart.com/c/kp/monin-syrup-coffee",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "classic", "black cherry"],
    title: "DaVinci Gourmet Classic Black Cherry Syrup, 25.4 fl oz",
    price: 18.48,
    reviews: 9,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "classic", "english toffee"],
    title: "DaVinci Gourmet Classic Syrup, English Toffee, 750ml",
    price: 14.06,
    reviews: 52,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "sugar-free", "banana"],
    title: "DaVinci Gourmet Sugar-Free Banana Syrup, 750 ml",
    price: 23.69,
    reviews: 32,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "classic", "vanilla"],
    title: "DaVinci Gourmet Classic Vanilla Syrup, 750ml Bottle + Gold Pump",
    price: 19.99,
    reviews: 1,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Includes pump; compare against non-pump listing separately.",
  },
  {
    match: ["davinci", "classic", "blackberry"],
    title: "DaVinci Gourmet Classic Blackberry Syrup, 25.4 fl oz",
    price: 12.93,
    reviews: 21,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet; sale price.",
  },
  {
    match: ["davinci", "sugar-free", "cherry"],
    title: "DaVinci Gourmet Sugar-Free Cherry Syrup, 25.4 fl oz",
    price: 13.40,
    reviews: 36,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "naturals", "vanilla"],
    title: "DaVinci Gourmet Naturals Vanilla Syrup, 25.4 fl oz",
    price: 25.68,
    reviews: 3,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "sugar-free", "english toffee"],
    title: "DaVinci Gourmet Sugar-Free English Toffee Syrup, 750 ml",
    price: 14.95,
    reviews: 210,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "classic", "banana"],
    title: "DaVinci Gourmet Classic Banana Syrup, 25.4 fl oz",
    price: 13.74,
    reviews: 12,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet; sale price.",
  },
  {
    match: ["davinci", "sugar-free", "vanilla"],
    title: "DaVinci Gourmet Sugar-Free Vanilla Syrup, 25.4 fl oz",
    price: 8.89,
    reviews: 517,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "High public review count but under-$10 WFS fee applies.",
  },
  {
    match: ["davinci", "sugar-free", "peppermint"],
    title: "DaVinci Gourmet Sugar-Free Peppermint Syrup, 25.4 oz",
    price: 13.25,
    reviews: 10,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet; sale price.",
  },
  {
    match: ["davinci", "classic", "hazelnut"],
    title: "DaVinci Gourmet Classic Original Hazelnut Syrup, 25.4 fl oz",
    price: 15.24,
    reviews: 131,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "sugar-free", "sweetener"],
    title: "DaVinci Gourmet Sugar-Free Sweetener Syrup, 25.4 fl oz",
    price: 13.42,
    reviews: 18,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "classic", "blueberry"],
    title: "DaVinci Gourmet Classic Blueberry Syrup, 25.4 fl oz",
    price: 20.85,
    reviews: 17,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "sugar-free", "butter rum"],
    title: "DaVinci Gourmet Sugar-Free Butter Rum Syrup, 25.4 oz",
    price: 13.37,
    reviews: 14,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
  {
    match: ["davinci", "classic", "peppermint"],
    title: "DaVinci Gourmet Classic Peppermint Syrup, 25.4 fl oz",
    price: 13.21,
    reviews: null,
    source: "https://www.walmart.com/c/kp/davinci-gourmet-sugar-syrups",
    note: "Public Walmart category snippet.",
  },
];

function clean(text) {
  return text
    .replace(/<!-- -->/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function packQtyFromTitle(title, uom) {
  const caseMatch = title.match(/(?:-|,)?\s*(\d+)\s*\/\s*Case/i);
  if (caseMatch) return Number(caseMatch[1]);
  const packMatch = title.match(/Pack of\s*(\d+)/i);
  if (packMatch) return Number(packMatch[1]);
  return uom && /case/i.test(uom) ? 1 : 1;
}

function brandFromTitle(title) {
  const lower = title.toLowerCase();
  if (lower.includes("torani")) return "Torani";
  if (lower.includes("monin")) return "Monin";
  if (lower.includes("davinci")) return "DaVinci";
  if (lower.includes("1883")) return "1883 Maison Routin";
  return title.split(" ")[0] || "";
}

function sizeFromTitle(title) {
  const match = title.match(/(\d+(?:\.\d+)?)\s*(mL|Liter|Liters|L|fl\.?\s*oz\.?|Fluid Ounces|Ounce|Ounces)/i);
  return match ? match[0].replace(/\s+/g, " ") : "";
}

function estimateWeightFromTitle(title, packQty) {
  const lower = title.toLowerCase();
  if (lower.includes("64 fl")) return 5.5;
  if (lower.includes("1 liter") || lower.includes("1 l")) return 3.0;
  if (lower.includes("375 ml")) return 1.4;
  if (lower.includes("750 ml") || lower.includes("25.4")) return 2.85;
  return packQty > 1 ? 2.75 : 2.75;
}

function parseSearchPage(html, sourceUrl) {
  const boxes = html.split('<div class="product-box-container').slice(1);
  return boxes.map((box) => {
    const href = box.match(/href="([^"]+)" data-testid="itemLink"/)?.[1] || "";
    const title = clean(box.match(/data-testid="itemDescription">(.*?)<\/span>/s)?.[1] || "");
    const price = Number((box.match(/data-testid="price"[^>]*>\$([0-9.,]+)/)?.[1] || "").replace(",", ""));
    const unitOfMeasure = clean(box.match(/data-testid="each"[^>]*>\/(?:<!-- -->)?\s*([^<]+)/)?.[1] || "");
    const itemNumber = box.match(/data-item-number="([^"]+)"/)?.[1] || "";
    const ratingText = clean(box.match(/Rated ([0-9.]+) out of 5 stars/)?.[0] || "");
    if (!href || !title || !price) return null;
    const packQty = packQtyFromTitle(title, unitOfMeasure);
    return {
      itemNumber,
      title,
      brand: brandFromTitle(title),
      size: sizeFromTitle(title),
      packQty,
      supplierCaseCost: price,
      supplierUnitCost: price / packQty,
      unitOfMeasure,
      supplierUrl: href.startsWith("http") ? href : baseUrl + href,
      sourceSearchUrl: sourceUrl,
      supplierRating: ratingText,
    };
  }).filter(Boolean);
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 research workbook",
      "accept": "text/html,application/xhtml+xml",
    },
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return await response.text();
}

async function collectCandidates() {
  const seen = new Set();
  const rows = [];
  for (const searchUrl of searchUrls) {
    try {
      const html = await fetchText(searchUrl);
      for (const item of parseSearchPage(html, searchUrl)) {
        if (seen.has(item.itemNumber || item.supplierUrl)) continue;
        seen.add(item.itemNumber || item.supplierUrl);
        rows.push(item);
      }
    } catch (error) {
      console.error(`Search fetch failed: ${searchUrl}: ${error.message}`);
    }
  }

  const syrupRows = rows
    .filter((row) => /syrup|sauce|sweetener/i.test(row.title))
    .filter((row) => row.supplierUnitCost <= 25)
    .slice(0, 100);

  for (const row of syrupRows) {
    try {
      const html = await fetchText(row.supplierUrl);
      const weight = Number(html.match(/"weightInPounds":([0-9.]+)/)?.[1] || "");
      const productPrice = Number(html.match(/"productPrice":\{"amount":([0-9.]+)/)?.[1] || "");
      if (weight) {
        row.supplierCaseWeight = weight;
        row.estUnitWeight = weight / row.packQty;
        row.weightSource = "Webstaurant product detail weightInPounds";
      } else {
        row.supplierCaseWeight = "";
        row.estUnitWeight = estimateWeightFromTitle(row.title, row.packQty);
        row.weightSource = "Estimated from size/title; verify in WFS estimator";
      }
      if (productPrice && Math.abs(productPrice - row.supplierCaseCost) > 0.01) {
        row.supplierCaseCost = productPrice;
        row.supplierUnitCost = productPrice / row.packQty;
      }
    } catch (error) {
      row.supplierCaseWeight = "";
      row.estUnitWeight = estimateWeightFromTitle(row.title, row.packQty);
      row.weightSource = "Estimated; detail fetch failed";
    }
  }
  return syrupRows;
}

function findComp(candidate) {
  const text = `${candidate.brand} ${candidate.title}`.toLowerCase().replace(/sugar free/g, "sugar-free");
  return walmartComps.find((comp) => comp.match.every((term) => text.includes(term.toLowerCase())));
}

function normalizeForAmazon(candidate) {
  return encodeURIComponent(candidate.title.replace(/\s+-\s+\d+\/Case/i, "").replace(/\s+Glass Bottle/i, "").trim());
}

function table(rows) {
  return rows.map((r) => r.map((v) => (v === undefined ? null : v)));
}

function setHeaderStyle(range) {
  range.format.fill.color = "#0f4c81";
  range.format.font.color = "#ffffff";
  range.format.font.bold = true;
  range.format.wrapText = true;
}

function styleSheet(sheet, headerRange, usedRange) {
  sheet.showGridLines = false;
  setHeaderStyle(headerRange);
  usedRange.format.font.name = "Aptos";
  usedRange.format.font.size = 10;
  usedRange.format.borders = { preset: "outside", style: "thin", color: "#A7B4C4" };
  usedRange.format.autofitColumns();
  usedRange.format.autofitRows();
}

const candidates = await collectCandidates();
const now = new Date();
const defaultInboundLabel = 1;
const defaultStorage = 0.06;
const referralMultiplier = 0.5;
const returnsReserve = 0;
const targetMargin = 0.2;

function wfsFeeFromBillableLb(billableLb, price) {
  if (!billableLb || !price) return "";
  let base;
  if (billableLb <= 1) base = 3.45;
  else if (billableLb <= 2) base = 4.95;
  else if (billableLb <= 3) base = 5.45;
  else if (billableLb <= 20) base = 5.75 + 0.4 * (billableLb - 4);
  else if (billableLb <= 30) base = 15.55 + 0.4 * (billableLb - 21);
  else if (billableLb <= 50) base = 14.55 + 0.4 * (billableLb - 31);
  else base = 17.55 + 0.4 * (billableLb - 51);
  return base + (price < 10 ? 1 : 0);
}

function referralFee(price) {
  if (!price) return "";
  return price * (price <= 15 ? 0.08 : 0.15) * referralMultiplier;
}

function requiredPriceAtTargetMargin(unitCost, billableLb) {
  const baseWfs = wfsFeeFromBillableLb(billableLb || 3, 15);
  const numerator = unitCost + baseWfs + defaultInboundLabel + defaultStorage + returnsReserve;
  return Math.round((numerator / (1 - targetMargin - 0.15 * referralMultiplier)) * 100) / 100;
}

const candidateRows = candidates.map((candidate, index) => {
  const comp = findComp(candidate);
  const status = comp ? "Walmart comp seeded" : "Supplier cost only";
  const confidence = comp ? "Medium" : "Needs marketplace match";
  const walmartPrice = comp?.price || "";
  const billableLb = candidate.estUnitWeight ? Math.ceil(candidate.estUnitWeight + 0.25) : "";
  const wfsFee = walmartPrice ? wfsFeeFromBillableLb(billableLb, walmartPrice) : "";
  const referral = walmartPrice ? referralFee(walmartPrice) : "";
  const profit = walmartPrice ? walmartPrice - candidate.supplierUnitCost - wfsFee - referral - defaultInboundLabel - defaultStorage - returnsReserve : "";
  const margin = walmartPrice ? profit / walmartPrice : "";
  const roi = walmartPrice ? profit / candidate.supplierUnitCost : "";
  const requiredPrice = requiredPriceAtTargetMargin(candidate.supplierUnitCost, billableLb);
  const decision = walmartPrice
    ? profit > 2 ? "Research priority" : profit > 0 ? "Thin margin" : "Reject"
    : "Need Walmart match";
  return {
    id: index + 1,
    status,
    confidence,
    ...candidate,
    walmartTitle: comp?.title || "",
    walmartPrice,
    walmartReviews: comp?.reviews ?? "",
    walmartSource: comp?.source || "",
    walmartNote: comp?.note || "No public Walmart match captured yet.",
    amazonSearch: `https://www.amazon.com/s?k=${normalizeForAmazon(candidate)}`,
    amazonDemandProxy: "",
    amazonNote: "Use BSR/review velocity from Amazon/Keepa/Jungle Scout; exact Amazon units are not public.",
    billableLb,
    wfsFee,
    referral,
    inboundLabel: defaultInboundLabel,
    storage: defaultStorage,
    returnsReserve,
    profit,
    margin,
    roi,
    requiredPrice,
    decision,
  };
});

const workbook = Workbook.create();
const dashboard = workbook.worksheets.add("Dashboard");
const candidatesSheet = workbook.worksheets.add("Candidates");
const compsSheet = workbook.worksheets.add("Verified Walmart Comps");
const assumptions = workbook.worksheets.add("Assumptions");

assumptions.getRange("A1:B13").values = [
  ["Assumption", "Value"],
  ["Referral category", "Grocery"],
  ["Inbound + labeling per unit", defaultInboundLabel],
  ["Monthly storage estimate per unit", defaultStorage],
  ["New seller referral multiplier", referralMultiplier],
  ["Returns reserve per unit", returnsReserve],
  ["Target margin", targetMargin],
  ["WFS weight packaging add-on", 0.25],
  ["Dimensional weight divisor", 139],
  ["Research date", now],
  ["WFS source", "https://marketplacelearn.walmart.com/guides/Walmart%20Fulfillment%20Services%20%28WFS%29/WFS%20basics/WFS-fees"],
  ["Referral source", "https://marketplacelearn.walmart.com/guides/Getting%20started/Onboarding/Referral-fee-schedule-for-contract-categories"],
  ["Amazon note", "Exact Amazon unit sales are not public. Use BSR/review velocity or paid tools: Keepa, Jungle Scout, Helium10."],
];
assumptions.getRange("B3:B7").setNumberFormat("$#,##0.00;[Red]-$#,##0.00");
assumptions.getRange("B5:B7").setNumberFormat("0.0%");
assumptions.getRange("B10").setNumberFormat("yyyy-mm-dd");
styleSheet(assumptions, assumptions.getRange("A1:B1"), assumptions.getRange("A1:B13"));

const headers = [
  "ID", "Status", "Confidence", "Brand", "Supplier Product", "Size", "Pack Qty", "Supplier Unit Cost",
  "Supplier Case Cost", "Supplier Case Weight", "Est Unit Weight", "Weight Source", "Supplier URL",
  "Walmart Comp Title", "Walmart Price", "Walmart Reviews", "Walmart Source", "Walmart Note",
  "Amazon Search", "Amazon Demand Proxy", "Billable WFS Lb", "WFS Fee", "Referral Fee", "Inbound + Label",
  "Storage", "Returns Reserve", "Estimated Profit", "Margin", "ROI", "Required Price @20% Margin",
  "Decision Flag", "Notes",
];

candidatesSheet.getRangeByIndexes(0, 0, 1, headers.length).values = [headers];
candidatesSheet.getRangeByIndexes(1, 0, candidateRows.length, headers.length).values = table(candidateRows.map((r) => [
  r.id,
  r.status,
  r.confidence,
  r.brand,
  r.title,
  r.size,
  r.packQty,
  r.supplierUnitCost,
  r.supplierCaseCost,
  r.supplierCaseWeight,
  r.estUnitWeight,
  r.weightSource,
  r.supplierUrl,
  r.walmartTitle,
  r.walmartPrice,
  r.walmartReviews,
  r.walmartSource,
  r.walmartNote,
  r.amazonSearch,
  r.amazonDemandProxy,
  r.billableLb,
  r.wfsFee,
  r.referral,
  r.inboundLabel,
  r.storage,
  r.returnsReserve,
  r.profit,
  r.margin,
  r.roi,
  r.requiredPrice,
  r.decision,
  r.amazonNote,
]));

const firstDataRow = 2;
const lastRow = candidateRows.length + 1;
candidatesSheet.freezePanes.freezeRows(1);
candidatesSheet.getRange(`H2:J${lastRow}`).setNumberFormat("$#,##0.00");
candidatesSheet.getRange(`K2:K${lastRow}`).setNumberFormat("0.00");
candidatesSheet.getRange(`O2:O${lastRow}`).setNumberFormat("$#,##0.00");
candidatesSheet.getRange(`V2:Z${lastRow}`).setNumberFormat("$#,##0.00");
candidatesSheet.getRange(`AA2:AA${lastRow}`).setNumberFormat("$#,##0.00;[Red]-$#,##0.00");
candidatesSheet.getRange(`AB2:AC${lastRow}`).setNumberFormat("0.0%");
candidatesSheet.getRange(`AD2:AD${lastRow}`).setNumberFormat("$#,##0.00");
styleSheet(
  candidatesSheet,
  candidatesSheet.getRangeByIndexes(0, 0, 1, headers.length),
  candidatesSheet.getRangeByIndexes(0, 0, candidateRows.length + 1, headers.length),
);
candidatesSheet.getRange("E:E").format.columnWidth = 44;
candidatesSheet.getRange("M:S").format.columnWidth = 28;
candidatesSheet.getRange("AF:AF").format.columnWidth = 36;

const compHeaders = ["Brand/Variant", "Walmart Price", "Reviews", "Source URL", "Research Note"];
compsSheet.getRangeByIndexes(0, 0, 1, compHeaders.length).values = [compHeaders];
compsSheet.getRangeByIndexes(1, 0, walmartComps.length, compHeaders.length).values = walmartComps.map((c) => [
  c.title,
  c.price,
  c.reviews,
  c.source,
  c.note,
]);
compsSheet.getRange(`B2:B${walmartComps.length + 1}`).setNumberFormat("$#,##0.00");
styleSheet(compsSheet, compsSheet.getRange("A1:E1"), compsSheet.getRangeByIndexes(0, 0, walmartComps.length + 1, compHeaders.length));
compsSheet.getRange("A:A").format.columnWidth = 56;
compsSheet.getRange("D:E").format.columnWidth = 42;

const verifiedCount = candidateRows.filter((r) => r.walmartPrice).length;
dashboard.getRange("A1:H1").merge();
dashboard.getRange("A1").values = [["WFS Syrup Product Research"]];
dashboard.getRange("A1").format.font.size = 18;
dashboard.getRange("A1").format.font.bold = true;
dashboard.getRange("A3:B9").values = [
  ["Supplier candidates", candidateRows.length],
  ["Walmart seeded comps", walmartComps.length],
  ["Candidate rows with Walmart comp", verifiedCount],
  ["Default inbound + label", defaultInboundLabel],
  ["Default storage", defaultStorage],
  ["Referral multiplier", referralMultiplier],
  ["Target margin", targetMargin],
];
dashboard.getRange("B6:B7").setNumberFormat("$#,##0.00");
dashboard.getRange("B8:B9").setNumberFormat("0.0%");

dashboard.getRange("A11:H11").values = [["How to use", "Meaning", "", "", "", "", "", ""]];
dashboard.getRange("A12:B18").values = [
  ["Research priority", "Profit > $2/unit using public Walmart comp and default costs."],
  ["Thin margin", "Positive but weak margin; likely only works with lower inbound/shipping or higher price."],
  ["Reject", "Not profitable under default assumptions."],
  ["Need Walmart match", "Supplier economics are populated; exact Walmart/Amazon match still required."],
  ["Amazon demand proxy", "Use public Amazon BSR/reviews or a paid tool. Exact Amazon sales are not public."],
  ["WFS fee", "Estimated from supplier weight + Walmart WFS table; confirm dimensions in WFS estimator."],
  ["Brand authorization", "Known brands may require resale authorization; treat as a gate before buying inventory."],
];
setHeaderStyle(dashboard.getRange("A11:H11"));

dashboard.getRange("D3:H3").values = [["Top Seeded Rows by Profit", "Walmart Price", "Profit", "Margin", "Flag"]];
setHeaderStyle(dashboard.getRange("D3:H3"));
const seeded = candidateRows
  .map((r, i) => ({ ...r, row: i + 2 }))
  .filter((r) => r.walmartPrice)
  .sort((a, b) => b.profit - a.profit)
  .slice(0, 12);
dashboard.getRangeByIndexes(3, 3, seeded.length, 5).values = seeded.map((r) => [
  r.title,
  r.walmartPrice,
  r.profit,
  r.margin,
  r.decision,
]);
dashboard.getRange(`E4:F${3 + seeded.length}`).setNumberFormat("$#,##0.00;[Red]-$#,##0.00");
dashboard.getRange(`G4:G${3 + seeded.length}`).setNumberFormat("0.0%");
styleSheet(dashboard, dashboard.getRange("A3:B3"), dashboard.getRange("A1:H18"));
dashboard.getRange("A:B").format.columnWidth = 28;
dashboard.getRange("D:D").format.columnWidth = 56;

const errorScan = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 300 },
  summary: "formula error scan",
});
console.log(errorScan.ndjson);

await fs.mkdir(outputDir, { recursive: true });
const preview = await workbook.render({ sheetName: "Dashboard", range: "A1:H18", scale: 2 });
await fs.writeFile(`${outputDir}/dashboard-preview.png`, new Uint8Array(await preview.arrayBuffer()));
const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(`${outputDir}/wfs-syrup-product-research.xlsx`);

console.log(`Saved ${outputDir}/wfs-syrup-product-research.xlsx with ${candidateRows.length} candidates.`);
