const categories = [
  { id: "home", label: "Home, Kitchen, Decor & Garden", describe: "15%", fee: price => price * 0.15 },
  { id: "everything", label: "Everything Else", describe: "15%", fee: price => price * 0.15 },
  { id: "apparel", label: "Apparel & Accessories", describe: "5% <= $15, 10% $15-$20, 15% > $20", fee: price => price <= 15 ? price * 0.05 : price <= 20 ? price * 0.10 : price * 0.15 },
  { id: "appliancesCompact", label: "Appliances - Compact", describe: "12% first $300, then 8%", fee: price => Math.min(price, 300) * 0.12 + Math.max(0, price - 300) * 0.08 },
  { id: "appliancesMajor", label: "Appliances - Major", describe: "8%", fee: price => price * 0.08 },
  { id: "auto", label: "Automotive & Powersports", describe: "12%", fee: price => price * 0.12 },
  { id: "baby", label: "Baby Products", describe: "8% <= $10, 15% > $10", fee: price => price <= 10 ? price * 0.08 : price * 0.15 },
  { id: "beauty", label: "Beauty, Health & Personal Care", describe: "8% <= $10, 15% > $10", fee: price => price <= 10 ? price * 0.08 : price * 0.15 },
  { id: "books", label: "Books", describe: "15%", fee: price => price * 0.15 },
  { id: "camera", label: "Camera & Photo", describe: "8%", fee: price => price * 0.08 },
  { id: "collectibles", label: "Collectibles (approved sellers)", describe: "8% first $2,500, then 2.35%", fee: price => Math.min(price, 2500) * 0.08 + Math.max(0, price - 2500) * 0.0235 },
  { id: "electronics", label: "Consumer Electronics", describe: "8%", fee: price => price * 0.08 },
  { id: "electronicsAccessories", label: "Electronics Accessories", describe: "15% first $100, then 8%", fee: price => Math.min(price, 100) * 0.15 + Math.max(0, price - 100) * 0.08 },
  { id: "grocery", label: "Grocery", describe: "8% <= $15, 15% > $15", fee: price => price <= 15 ? price * 0.08 : price * 0.15 },
  { id: "furniture", label: "Indoor & Outdoor Furniture", describe: "15% first $200, then 10%", fee: price => Math.min(price, 200) * 0.15 + Math.max(0, price - 200) * 0.10 },
  { id: "industrial", label: "Industrial & Scientific Supplies", describe: "12%", fee: price => price * 0.12 },
  { id: "jewelry", label: "Jewelry & Precious Metals", describe: "20% first $250, then 5%", fee: price => Math.min(price, 250) * 0.20 + Math.max(0, price - 250) * 0.05 },
  { id: "luggage", label: "Luggage & Travel Accessories", describe: "15%", fee: price => price * 0.15 },
  { id: "music", label: "Music", describe: "15%", fee: price => price * 0.15 },
  { id: "instruments", label: "Musical Instruments", describe: "12%", fee: price => price * 0.12 },
  { id: "office", label: "Office Products", describe: "15% default", fee: price => price * 0.15 },
  { id: "outdoorPower", label: "Outdoor Power Tools", describe: "15% <= $500, 8% > $500", fee: price => price <= 500 ? price * 0.15 : price * 0.08 },
  { id: "outdoors", label: "Outdoors Products & Sports", describe: "15% default", fee: price => price * 0.15 },
  { id: "pc", label: "Personal Computers", describe: "6%", fee: price => price * 0.06 },
  { id: "pet", label: "Pet Supplies", describe: "15%", fee: price => price * 0.15 },
  { id: "plumbing", label: "Plumbing, Heating, Cooling & Ventilation", describe: "10%", fee: price => price * 0.10 },
  { id: "shoes", label: "Shoes, Handbags, Backpacks & Sunglasses", describe: "15%", fee: price => price * 0.15 },
  { id: "software", label: "Software & Computer Video Games", describe: "15%", fee: price => price * 0.15 },
  { id: "tires", label: "Tires & Wheels", describe: "10%", fee: price => price * 0.10 },
  { id: "tools", label: "Tools & Home Improvement", describe: "15%", fee: price => price * 0.15 },
  { id: "toys", label: "Toys & Games", describe: "15%", fee: price => price * 0.15 },
  { id: "video", label: "Video & DVD", describe: "15%", fee: price => price * 0.15 },
  { id: "consoles", label: "Video Game Consoles", describe: "8%", fee: price => price * 0.08 },
  { id: "watches", label: "Watches", describe: "15% first $1,500, then 3%", fee: price => Math.min(price, 1500) * 0.15 + Math.max(0, price - 1500) * 0.03 },
  { id: "custom", label: "Custom rate", describe: "Manual", fee: (price, customRate) => price * (customRate / 100) },
];

const fields = {};
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const pct = value => `${Number.isFinite(value) ? value.toFixed(1) : "0.0"}%`;

function value(id) {
  const element = fields[id] || document.getElementById(id);
  return Number.parseFloat(element.value) || 0;
}

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

function formatMoney(value) {
  return money.format(Number.isFinite(value) ? value : 0);
}

function getSelectedFulfillment() {
  return document.querySelector('input[name="fulfillment"]:checked').value;
}

function getCategory() {
  return categories.find(category => category.id === fields.category.value) || categories[0];
}

function sortedDimensions() {
  return [value("length"), value("width"), value("height")].sort((a, b) => b - a);
}

function getGirth() {
  const [, median, shortest] = sortedDimensions();
  return 2 * (median + shortest);
}

function standardWfsBaseFee(shippingWeight) {
  if (shippingWeight <= 1) return 3.45;
  if (shippingWeight <= 2) return 4.95;
  if (shippingWeight <= 3) return 5.45;
  if (shippingWeight <= 20) return 5.75 + 0.4 * (shippingWeight - 4);
  if (shippingWeight <= 30) return 15.55 + 0.4 * (shippingWeight - 21);
  if (shippingWeight <= 50) return 14.55 + 0.4 * (shippingWeight - 31);
  return 17.55 + 0.4 * (shippingWeight - 51);
}

function wfsEstimate(sellingPrice) {
  const weight = value("unitWeight");
  const length = value("length");
  const width = value("width");
  const height = value("height");
  const [longest, median] = sortedDimensions();
  const girth = getGirth();
  const dimWeight = length && width && height ? (length * width * height) / 139 : 0;
  const isBigBulky = weight > 150 || longest > 108 || longest + girth > 165;

  let shippingWeight = Math.ceil(Math.max(weight, dimWeight) + 0.25);
  if (weight < 1) shippingWeight = Math.ceil(weight + 0.25);
  shippingWeight = Math.max(1, shippingWeight);

  let fulfillmentFee;
  let fulfillmentLabel;
  let oversizeFee = 0;

  if (isBigBulky) {
    const bulkyWeight = Math.ceil(weight);
    fulfillmentFee = 155 + 0.8 * Math.max(0, bulkyWeight - 90);
    fulfillmentLabel = `WFS big & bulky (${bulkyWeight} lb)`;
  } else {
    fulfillmentFee = standardWfsBaseFee(shippingWeight);
    fulfillmentLabel = `WFS standard (${shippingWeight} lb billable)`;

    if (longest > 96 || longest + girth > 130) {
      oversizeFee = 20;
      fulfillmentFee += oversizeFee;
    } else if (longest > 48 || median > 30 || longest + girth > 105) {
      oversizeFee = 3;
      fulfillmentFee += oversizeFee;
    }

    if (fields.isApparel.checked) fulfillmentFee += 0.5;
    if (fields.isHazmat.checked) fulfillmentFee += 0.5;
    if (sellingPrice < 10) fulfillmentFee += 1;
  }

  const cubicFeet = length && width && height ? (length * width * height) / 1728 : 0;
  const days = value("storageDays");
  const monthlyRate = fields.peakStorage.checked && days > 30 ? 2.25 : 0.75;
  const storageFee = cubicFeet * days * (monthlyRate / 30);

  return {
    cost: fulfillmentFee + storageFee,
    fulfillmentFee,
    storageFee,
    shippingWeight,
    dimWeight,
    label: fulfillmentLabel,
    oversizeFee,
    isBigBulky,
  };
}

function calculate(overrides = {}) {
  const sellingPrice = overrides.sellingPrice ?? value("sellingPrice");
  const wholesaleCost = overrides.wholesaleCost ?? value("wholesaleCost");
  const shippingCharged = value("shippingCharged");
  const totalSalesPrice = sellingPrice + shippingCharged;
  const category = getCategory();
  const referralFee = category.fee(totalSalesPrice, value("customReferralRate"));
  const fulfillmentMode = getSelectedFulfillment();
  const fulfillment = fulfillmentMode === "wfs"
    ? wfsEstimate(sellingPrice)
    : { cost: value("manualShipping"), label: "Manual fulfillment", fulfillmentFee: value("manualShipping"), storageFee: 0 };
  const returnReserve = sellingPrice * (value("returnRate") / 100) + value("returnCost") * (value("returnRate") / 100);
  const otherCosts = value("otherFees") + value("adCost") + value("inboundCost");
  const totalCost = wholesaleCost + referralFee + fulfillment.cost + returnReserve + otherCosts;
  const profit = totalSalesPrice - totalCost;
  const margin = totalSalesPrice ? (profit / totalSalesPrice) * 100 : 0;
  const roi = wholesaleCost ? (profit / wholesaleCost) * 100 : 0;
  const effectiveReferralRate = totalSalesPrice ? (referralFee / totalSalesPrice) * 100 : 0;

  return {
    sellingPrice,
    wholesaleCost,
    shippingCharged,
    totalSalesPrice,
    category,
    referralFee,
    effectiveReferralRate,
    fulfillment,
    returnReserve,
    otherCosts,
    totalCost,
    profit,
    margin,
    roi,
  };
}

function estimateBreakEven() {
  let low = 0;
  let high = Math.max(value("sellingPrice") * 2, value("wholesaleCost") * 3, 25);

  for (let i = 0; i < 80; i += 1) {
    const mid = (low + high) / 2;
    const profit = calculate({ sellingPrice: mid }).profit;
    if (profit >= 0) high = mid;
    else low = mid;
  }

  return high;
}

function setMetricClass(id, amount, neutral = false) {
  const element = document.getElementById(id);
  element.classList.toggle("negative", amount < 0);
  element.classList.toggle("neutral", neutral && amount >= 0);
}

function renderWaterfall(result) {
  const rows = [
    ["Total sales price", result.totalSalesPrice],
    ["Wholesale cost", -result.wholesaleCost],
    [`Referral fee (${pct(result.effectiveReferralRate)})`, -result.referralFee],
    [result.fulfillment.label, -result.fulfillment.cost],
    ["Returns reserve", -result.returnReserve],
    ["Other + ads + inbound", -result.otherCosts],
  ];

  fields.waterfall.innerHTML = rows.map(([label, amount]) => `
    <div class="waterfall-row">
      <span>${label}</span>
      <strong class="${amount < 0 ? "bad" : "good"}">${amount < 0 ? "-" : ""}${formatMoney(Math.abs(amount))}</strong>
    </div>
  `).join("") + `
    <div class="waterfall-row total ${result.profit < 0 ? "loss" : ""}">
      <span>Profit per unit</span>
      <strong>${formatMoney(result.profit)}</strong>
    </div>
  `;
}

function renderSensitivity() {
  const basis = fields.sensitivityBasis.value;
  const changes = [-10, -5, 0, 5, 10];
  setText("basisColumn", basis === "sellingPrice" ? "Selling price" : "Wholesale cost");

  fields.sensitivityRows.innerHTML = changes.map(change => {
    const multiplier = 1 + change / 100;
    const overrides = basis === "sellingPrice"
      ? { sellingPrice: value("sellingPrice") * multiplier }
      : { wholesaleCost: value("wholesaleCost") * multiplier };
    const result = calculate(overrides);
    const basisValue = basis === "sellingPrice" ? result.sellingPrice : result.wholesaleCost;
    const tone = result.profit < 0 ? "bad" : result.margin < 12 ? "warn" : "good";
    return `
      <tr class="${change === 0 ? "base-row" : ""}">
        <td>${change === 0 ? "Base" : `${change > 0 ? "+" : ""}${change}%`}</td>
        <td>${formatMoney(basisValue)}</td>
        <td class="${tone}">${formatMoney(result.profit)}</td>
        <td class="${tone}">${pct(result.margin)}</td>
        <td class="${tone}">${pct(result.roi)}</td>
      </tr>
    `;
  }).join("");
}

function renderAssumptions(result) {
  const assumptions = [
    `Referral uses ${result.category.label}: ${result.category.describe}.`,
    getSelectedFulfillment() === "wfs"
      ? `${result.fulfillment.label}; storage is ${formatMoney(result.fulfillment.storageFee)} per unit.`
      : `Manual fulfillment is ${formatMoney(result.fulfillment.cost)} per unit.`,
    `Returns reserve equals return rate times selling price and return handling cost.`,
    "Tax, payment timing, damaged inventory, and Walmart policy exceptions are not included.",
  ];

  fields.assumptionList.innerHTML = assumptions.map(item => `<li>${item}</li>`).join("");
}

function render() {
  const result = calculate();
  const breakEven = estimateBreakEven();
  const units = value("unitsMonthly");
  const monthlyProfit = result.profit * units;
  const monthlyRevenue = result.totalSalesPrice * units;
  const monthlyCosts = result.totalCost * units;

  setText("scenarioName", fields.productName.value || "Unnamed product");
  setText("profitPerUnit", formatMoney(result.profit));
  setText("margin", pct(result.margin));
  setText("roi", pct(result.roi));
  setText("breakEven", formatMoney(breakEven));
  setText("unitCount", `${units.toLocaleString("en-US")} units`);
  setText("monthlyProfit", formatMoney(monthlyProfit));
  setText("monthlyRevenue", formatMoney(monthlyRevenue));
  setText("monthlyCosts", formatMoney(monthlyCosts));
  setText("capitalNeeded", formatMoney(result.wholesaleCost * units));

  setMetricClass("profitPerUnit", result.profit);
  setMetricClass("margin", result.margin);
  setMetricClass("roi", result.roi);
  setMetricClass("breakEven", 1, true);

  const status = document.getElementById("statusPill");
  status.className = "status";
  if (result.profit <= 0) {
    status.classList.add("loss");
    status.textContent = "Loss";
  } else if (result.margin < 12 || result.roi < 25) {
    status.classList.add("watch");
    status.textContent = "Watch";
  } else {
    status.classList.add("profitable");
    status.textContent = "Profitable";
  }

  document.getElementById("manualShippingWrap").classList.toggle("is-muted", getSelectedFulfillment() !== "manual");
  fields.customReferralRate.disabled = fields.category.value !== "custom";

  renderWaterfall(result);
  renderSensitivity();
  renderAssumptions(result);
}

function saveScenario() {
  const data = {};
  document.querySelectorAll("input, select").forEach(input => {
    if (input.type === "radio") {
      if (input.checked) data[input.name] = input.value;
    } else if (input.type === "checkbox") {
      data[input.id] = input.checked;
    } else {
      data[input.id] = input.value;
    }
  });
  localStorage.setItem("walmartProfitScenario", JSON.stringify(data));
  document.getElementById("saveButton").querySelector("span").textContent = "Saved";
  window.setTimeout(() => document.getElementById("saveButton").querySelector("span").textContent = "Save", 1200);
}

function loadScenario() {
  const saved = localStorage.getItem("walmartProfitScenario");
  if (!saved) return;

  try {
    const data = JSON.parse(saved);
    Object.entries(data).forEach(([key, savedValue]) => {
      const radio = document.querySelector(`input[name="${key}"][value="${savedValue}"]`);
      if (radio) {
        radio.checked = true;
        return;
      }
      const input = document.getElementById(key);
      if (!input) return;
      if (input.type === "checkbox") input.checked = Boolean(savedValue);
      else input.value = savedValue;
    });
  } catch {
    localStorage.removeItem("walmartProfitScenario");
  }
}

function resetScenario() {
  localStorage.removeItem("walmartProfitScenario");
  window.location.reload();
}

function init() {
  document.querySelectorAll("[id]").forEach(element => {
    fields[element.id] = element;
  });

  fields.category.innerHTML = categories.map(category => (
    `<option value="${category.id}">${category.label} (${category.describe})</option>`
  )).join("");

  loadScenario();

  document.querySelectorAll("input, select").forEach(input => {
    input.addEventListener("input", render);
    input.addEventListener("change", render);
  });
  fields.saveButton.addEventListener("click", saveScenario);
  fields.resetButton.addEventListener("click", resetScenario);

  render();
}

init();
