

export const materials = [
  { code: "MS", name: "Mild Steel", thicknesses: [1, 2, 3, 5, 6] },
  { code: "SS", name: "Stainless Steel", thicknesses: [1, 2, 3, 4] },
  { code: "AL", name: "Aluminium", thicknesses: [1, 2, 3] },
] as const;

export type MaterialCode = (typeof materials)[number]["code"];

export type PartLine = {
  filename: string;
  sizeKB: number;
  material: MaterialCode; // code like "MS"
  thickness: number;      // mm
  qty: number;
};

// Extremely simple mocked pricing model for UI-only prototype.
// It intentionally does NOT call any backend or worker; numbers are deterministic but fake.
export function mockPrice(parts: PartLine[]) {
  const matMul: Record<string, number> = { MS: 1.0, SS: 1.35, AL: 1.15 };

  let materialCost = 0;
  let machineCost = 0;

  for (const p of parts) {
    const m = matMul[p.material] ?? 1.0;
    // Fake material: thickness weight * multiplier * qty
    materialCost += p.qty * m * (p.thickness * 8);
    // Fake machine: base + per-thickness * qty
    machineCost += p.qty * (10 + p.thickness * 5);
  }

  const handling = 150; // flat handling in ₹ for prototype
  const subtotal = Math.round(materialCost + machineCost + handling);
  const total = Math.max(800, subtotal); // enforce a minimum order value

  return {
    breakdown: {
      material: Math.round(materialCost),
      machine: Math.round(machineCost),
      handling,
    },
    total,
  } as const;
}