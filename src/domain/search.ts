import { categoryById } from "./catalog";
import type { Product } from "./types";

// Normaliza: minúsculas y sin tildes.
function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function sharedPrefix(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

// Dos "palabras" hacen match si una es prefijo de la otra, o comparten una raíz
// de 4+ letras. Esto tolera plurales ("arroces" ↔ "arroz" comparten "arro").
function tokensMatch(q: string, p: string): boolean {
  return p.startsWith(q) || q.startsWith(p) || sharedPrefix(q, p) >= 4;
}

// Texto buscable: marca + nombre + subcategoría + categoría.
export function searchableText(product: Product): string {
  const cat = categoryById(product.categoryId);
  return normalize(
    [product.brand, product.name, product.subcategory ?? "", cat?.name ?? ""].join(" "),
  );
}

/** Match tolerante (sin tildes, con plurales, por categoría). AND entre palabras. */
export function matchProduct(query: string, product: Product): boolean {
  const q = normalize(query).trim();
  if (!q) return true;
  const qTokens = q.split(/\s+/).filter((t) => t.length >= 2);
  if (qTokens.length === 0) return true;
  const pTokens = searchableText(product).split(/\s+/).filter(Boolean);
  return qTokens.every((qt) => pTokens.some((pt) => tokensMatch(qt, pt)));
}
