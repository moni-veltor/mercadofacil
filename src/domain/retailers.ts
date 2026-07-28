import type { Retailer } from "./types";

// Cadenas comparadas. Colores aproximados de marca.
export const retailers: Retailer[] = [
  { id: "exito", name: "Éxito", color: "#FFDD00", textOn: "#12281F" },
  { id: "jumbo", name: "Jumbo", color: "#009B3A", textOn: "#FFFFFF" },
  { id: "olimpica", name: "Olímpica", color: "#E30613", textOn: "#FFFFFF" },
];

export const retailerById = (id: string): Retailer | undefined =>
  retailers.find((r) => r.id === id);
