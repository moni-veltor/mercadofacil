import { categoryById } from "./catalog";
import type { Product } from "./types";

// Normaliza: minúsculas y sin tildes.
function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

// Reduce un término a su forma singular aproximada (español):
//  arroces → arroz · aceites → aceite · papeles → papel · huevos → huevo
// No busca ser lingüísticamente perfecto, solo consistente para emparejar.
function stem(w: string): string {
  if (w.length > 4 && w.endsWith("ces")) return w.slice(0, -3) + "z"; // arroces→arroz
  if (w.length > 4 && w.endsWith("es")) return w.slice(0, -2); // papeles→papel
  if (w.length > 3 && w.endsWith("s")) return w.slice(0, -1); // aceites→aceite
  return w;
}

// Texto buscable: marca + nombre + subcategoría + categoría.
export function searchableText(product: Product): string {
  const cat = categoryById(product.categoryId);
  return normalize(
    [product.brand, product.name, product.subcategory ?? "", cat?.name ?? ""].join(" "),
  );
}

/**
 * Match tolerante: sin tildes, con plurales, por nombre/marca/subcategoría.
 * Cada palabra buscada (en singular) debe ser prefijo de —o igual a— alguna
 * palabra del producto. Así "arroz" trae arroces pero NO banano ni papa.
 */
export function matchProduct(query: string, product: Product): boolean {
  const q = normalize(query).trim();
  if (!q) return true;
  const qStems = q
    .split(/\s+/)
    .filter((t) => t.length >= 2)
    .map(stem);
  if (qStems.length === 0) return true;
  const pTokens = searchableText(product)
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  return qStems.every((qs) => pTokens.some((pt) => pt === qs || pt.startsWith(qs)));
}
