import { retailers } from "./retailers";
import { cheapest, type PriceEntry } from "./pricing";
import type { Product, RetailerId } from "./types";

export interface ListItem {
  productId: string;
  qty: number;
}

export interface BasketRow {
  product: Product;
  qty: number;
  best: PriceEntry | null;
}

export interface StoreTotal {
  id: RetailerId;
  total: number;
  missing: number; // productos de la lista que la cadena no tiene
  complete: boolean; // la cadena tiene todos los productos
}

export interface BasketResult {
  rows: BasketRow[];
  storeTotals: StoreTotal[];
  /** Cadena más barata que tiene TODOS los productos (o null si ninguna). */
  bestSingle: StoreTotal | null;
  /** Costo comprando cada producto donde es más barato. */
  combinationTotal: number;
  /** Cuántas cadenas distintas hay que visitar para la mejor combinación. */
  combinationStores: number;
  /** Ahorro de la mejor combinación frente al mejor súper único. */
  savingsVsBestSingle: number;
}

export function computeBasket(items: ListItem[], products: Product[]): BasketResult {
  const rows: BasketRow[] = items
    .map((i) => {
      const product = products.find((p) => p.id === i.productId);
      return product ? { product, qty: i.qty, best: cheapest(product) } : null;
    })
    .filter((r): r is BasketRow => r !== null);

  const storeTotals: StoreTotal[] = retailers.map((r) => {
    let total = 0;
    let missing = 0;
    rows.forEach(({ product, qty }) => {
      const p = product.prices[r.id];
      if (typeof p === "number") total += p * qty;
      else missing += 1;
    });
    return { id: r.id, total, missing, complete: rows.length > 0 && missing === 0 };
  });

  const completas = storeTotals.filter((s) => s.complete);
  const bestSingle = completas.length
    ? completas.reduce((a, b) => (a.total <= b.total ? a : b))
    : null;

  let combinationTotal = 0;
  rows.forEach(({ best, qty }) => {
    if (best) combinationTotal += best.price * qty;
  });

  const combinationStores = new Set(
    rows.map((r) => r.best?.id).filter(Boolean),
  ).size;

  const savingsVsBestSingle = bestSingle
    ? Math.max(0, bestSingle.total - combinationTotal)
    : 0;

  return {
    rows,
    storeTotals,
    bestSingle,
    combinationTotal,
    combinationStores,
    savingsVsBestSingle,
  };
}
