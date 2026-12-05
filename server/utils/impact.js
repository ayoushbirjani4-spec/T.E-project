/**
 * Circular economy impact conversion factors per 1 kg of reclaimed waste paper.
 * Based on EPA / Paper Recycling Coalition benchmark averages:
 * - 1 metric ton (1000 kg) recycled paper saves ~17 trees, ~26,500 L water, ~1.5 t CO2e.
 */
export const IMPACT_FACTORS = {
  TREES_PER_KG: 0.017,
  WATER_LITERS_PER_KG: 26.5,
  CO2_KG_PER_KG: 1.5,
  SHEETS_A4_80GSM_PER_KG: 160,
  CREDITS_PER_KG: 10,
};

export function calculateImpact(wasteKg = 0) {
  const kg = Math.max(0, Number(wasteKg) || 0);
  return {
    wasteKg: Number(kg.toFixed(2)),
    treesSaved: Number((kg * IMPACT_FACTORS.TREES_PER_KG).toFixed(3)),
    waterLitersSaved: Math.round(kg * IMPACT_FACTORS.WATER_LITERS_PER_KG),
    co2KgAvoided: Number((kg * IMPACT_FACTORS.CO2_KG_PER_KG).toFixed(2)),
    equivalentA4Sheets: Math.round(kg * IMPACT_FACTORS.SHEETS_A4_80GSM_PER_KG),
  };
}
