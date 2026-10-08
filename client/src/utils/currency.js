// Central USD → NPR conversion for every financial detail.
// Rate is kept in one place so the whole dashboard stays consistent.
export const USD_TO_NPR = 140;

export const usdToNpr = (usd) => {
  const value = Number(usd);
  if (!Number.isFinite(value)) return 0;
  return Math.round(value * USD_TO_NPR);
};

export const formatUSD = (usd) =>
  `$${Number(usd).toLocaleString("en-US")}`;

export const formatNPR = (usd) =>
  `Rs ${usdToNpr(usd).toLocaleString("en-IN")}`;

// "$25,000 (≈ Rs 35,00,000)" — used on every tuition / living / fee label.
export const formatDualCurrency = (usd) => {
  if (usd === null || usd === undefined || usd === "") return "Not available";
  const value = Number(usd);
  if (!Number.isFinite(value)) return String(usd);
  return `${formatUSD(value)} (≈ ${formatNPR(value)})`;
};

// Extracts the first $ amount from a legacy display string, e.g.
// "$5,727.21 per 12-18 credits" → 5727.21
export const extractUSD = (text) => {
  if (typeof text === "number") return text;
  if (!text) return null;
  const match = String(text).replace(/,/g, "").match(/\$([\d.]+)/);
  return match ? Number(match[1]) : null;
};

// Appends the NPR equivalent to a legacy display string when it holds a $ value.
export const withNPR = (text) => {
  const usd = extractUSD(text);
  if (usd === null) return text;
  return `${text} (≈ ${formatNPR(usd)})`;
};
