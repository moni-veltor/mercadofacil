// Modelos de dominio de MercadoFácil. Sin framework.

export type RetailerId = "exito" | "jumbo" | "olimpica";

export interface Retailer {
  id: RetailerId;
  name: string;
  color: string; // color de marca
  textOn: string; // color de texto legible sobre `color`
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  subcategories: string[];
}

export type UnitType = "g" | "ml" | "un";

/** Cantidad normalizada del producto para el precio unitario. */
export interface Unit {
  amount: number;
  type: UnitType;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  size: string; // presentación, p. ej. "1100 ml"
  categoryId: string;
  subcategory?: string;
  /** Precio (COP) por cadena. Una cadena puede no tener el producto. */
  prices: Partial<Record<RetailerId, number>>;
  /** Unidad normalizada (opcional). Si falta, se deriva de `size`. */
  unit?: Unit;
}
