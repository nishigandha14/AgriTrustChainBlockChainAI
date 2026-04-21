// ============================================================
// FILE: backend/ai/trustScore.js
// ROLE: AI Trust Score Engine (Rule-Based)
//       Analyzes product data and returns score 0–100
//       In production: replace rules with ML model (scikit-learn/TF)
// ============================================================

/**
 * calculateTrustScore
 * @param {Object} productData - The product fields submitted by farmer
 * @returns {{ score: number, reasons: string[] }}
 */
const calculateTrustScore = (productData) => {
  let score   = 100;
  const reasons = [];

  const { name, cropType, quantity, harvestDate, location, certifications, description } = productData;

  // ── Rule 1: Required fields check ────────────────────────
  const missing = [];
  if (!name)        missing.push('name');
  if (!cropType)    missing.push('cropType');
  if (!quantity)    missing.push('quantity');
  if (!harvestDate) missing.push('harvestDate');
  if (!location)    missing.push('location');

  if (missing.length > 0) {
    score -= 30;
    reasons.push(`⚠ Missing required fields: ${missing.join(', ')} (-30)`);
  }

  // ── Rule 2: Quantity anomaly ──────────────────────────────
  const qty = parseFloat(quantity);
  if (qty > 10000) {
    score -= 20;
    reasons.push('⚠ Suspiciously large quantity > 10,000 (-20)');
  } else if (qty > 1000) {
    score -= 10;
    reasons.push('⚠ Large quantity > 1,000 — requires verification (-10)');
  } else if (qty <= 0) {
    score -= 30;
    reasons.push('⚠ Invalid quantity (zero or negative) (-30)');
  }

  // ── Rule 3: Suspicious name ───────────────────────────────
  const suspiciousKeywords = ['fake', 'test', 'dummy', 'unknown', 'xxx'];
  const nameLower = (name || '').toLowerCase();
  if (suspiciousKeywords.some(kw => nameLower.includes(kw))) {
    score -= 10;
    reasons.push('⚠ Suspicious product name detected (-10)');
  }

  // ── Rule 4: Harvest date validation ───────────────────────
  if (harvestDate) {
    const harvest  = new Date(harvestDate);
    const today    = new Date();
    const yearsDiff = (today - harvest) / (1000 * 60 * 60 * 24 * 365);

    if (isNaN(harvest.getTime())) {
      score -= 10;
      reasons.push('⚠ Invalid harvest date format (-10)');
    } else if (harvest > today) {
      score -= 15;
      reasons.push('⚠ Harvest date is in the future (-15)');
    } else if (yearsDiff > 2) {
      score -= 10;
      reasons.push('⚠ Product harvested more than 2 years ago (-10)');
    }
  }

  // ── Rule 5: Certifications boost ─────────────────────────
  if (certifications && certifications.trim().length > 2) {
    score += 5;
    reasons.push('✓ Certifications provided (+5)');
  }

  // ── Rule 6: Description completeness ─────────────────────
  if (description && description.trim().length > 20) {
    score += 3;
    reasons.push('✓ Detailed description provided (+3)');
  }

  // ── Clamp score to 0–100 ─────────────────────────────────
  score = Math.max(0, Math.min(100, score));

  // ── If all clear ──────────────────────────────────────────
  if (reasons.length === 0) {
    reasons.push('✓ All checks passed — maximum trust score awarded');
  }

  return { score, reasons };
};

/**
 * getTrustLabel - human-readable label for score
 */
const getTrustLabel = (score) => {
  if (score >= 85) return 'High Trust';
  if (score >= 65) return 'Medium Trust';
  if (score >= 40) return 'Low Trust';
  return 'Untrusted';
};

module.exports = { calculateTrustScore, getTrustLabel };