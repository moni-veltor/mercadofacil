import type { Product, RetailerId } from "./types";

export interface PriceEntry {
  id: RetailerId;
  price: number;
}

/** Precios disponibles del producto, ordenados de menor a mayor. */
export function priceEntries(product: Product): PriceEntry[] {
  return (Object.entries(product.prices) as [RetailerId, number][])
    .filter(([, p]) => typeof p === "number")
    .map(([id, price]) => ({ id, price }))
    .sort((a, b) => a.price - b.price);
}

/** Cadena más barata (o null si no hay precios). */
export function cheapest(product: Product): PriceEntry | null {
  return priceEntries(product)[0] ?? null;
}

/** Ahorro entre la cadena más cara y la más barata. */
export function savings(product: Product): number {
  const entries = priceEntries(product);
  if (entries.length < 2) return 0;
  return entries[entries.length - 1].price - entries[0].price;
}
