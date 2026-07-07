# Walmart Profitability Review Pack

This repo packages the Walmart wholesale profitability calculator and syrup product research workbook for external review.

## What is inside

- `tool/` - static browser app for Walmart profit calculations. Open `tool/index.html`.
- `research/outputs/wfs-syrup-research/wfs-syrup-product-research.xlsx` - research workbook with syrup candidate calculations.
- `research/scripts/build_wfs_syrup_research.mjs` - script used to generate the workbook.
- `research/outputs/wfs-syrup-research/dashboard-preview.png` - preview image of the workbook dashboard.
- `research/outputs/wfs-syrup-research/wfs-syrup-product-research.xlsx.inspect.ndjson` - spreadsheet inspection output.

## Current assumptions to review

- Walmart WFS and referral values should be verified against the latest Walmart Marketplace fee calculator before buying inventory.
- Walmart direct scraping was blocked during research, so Walmart competitor pricing in the workbook should be treated as a candidate signal, not final proof.
- Amazon exact sales are not public; demand estimates should be validated with BSR, review velocity, or a paid marketplace data source.
- Supplier shipping, case pack handling, labeling, inbound freight, returns, storage, and ads can materially change profitability.

## Example product discussed

Faire Syruvia sugar-free blueberry syrup:

- Case cost: `$22.50` for 6 bottles.
- Unit cost: `$3.75`.
- Walmart single-bottle selling price scenario: `$9.99`.
- WFS fee provided by Walmart calculator: `$6.45`.
- Referral fee: `$0.80`, or `$0.40` with a 50% new-seller referral discount.
- Labeling and inbound assumption: about `$1.00`.
- Estimated profit at `$9.99` with discounted referral: `9.99 - 3.75 - 6.45 - 0.40 - 1.00 = -$1.61`.

## How to review

1. Open `tool/index.html` to test the calculator.
2. Open the workbook and check formulas, assumptions, and source columns.
3. Re-check WFS fee, referral fee, supplier unit cost, supplier shipping, and Walmart selling price for any product before purchasing inventory.
