import type { Product, Unit } from "./types";

// Deriva la unidad normalizada desde el texto de presentación ("5000 g", "1 kg",
// "1100 ml", "30 unidades", "12 rollos"…). Convierte kg→g y L→ml.
export function parseUnit(size: string): Unit {
  const s = size.toLowerCase().trim();
  const num = parseFloat(s.replace(",", "."));
  if (isNaN(num) || num <= 0) return { amount: 1, type: "un" };
  if (/\bkg\b/.test(s)) return { amount: num * 1000, type: "g" };
  if (/\bg\b/.test(s)) return { amount: num, type: "g" };
  if (/\bml\b/.test(s)) return { amount: num, type: "ml" };
  if (/\b(l|lt|litro|litros)\b/.test(s)) return { amount: num * 1000, type: "ml" };
  return { amount: num, type: "un" }; // unidades, rollos, etc.
}

/** Unidad del producto (explícita si existe, si no derivada del tamaño). */
export function productUnit(product: Product): Unit {
  return product.unit ?? parseUnit(product.size);
}

/** Precio por unidad base: por kg (g), por L (ml) o por unidad. */
export function unitPrice(price: number, unit: Unit): { value: number; label: string } {
  switch (unit.type) {
    case "g":
      return { value: (price / unit.amount) * 1000, label: "kg" };
    case "ml":
      return { value: (price / unit.amount) * 1000, label: "L" };
    default:
      return { value: price / unit.amount, label: "un" };
  }
}
