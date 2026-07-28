import type { Category } from "./types";

// Taxonomía de categorías de mercado (basada en un supermercado colombiano típico).
export const categories: Category[] = [
  {
    id: "aseo",
    name: "Aseo del hogar",
    emoji: "🧴",
    subcategories: [
      "Jabones, detergentes y limpiadores",
      "Papel higiénico",
      "Lavalozas y desengrasantes",
      "Suavizantes",
      "Servilletas y toallas de cocina",
    ],
  },
  {
    id: "frutas-verduras",
    name: "Frutas y verduras",
    emoji: "🥦",
    subcategories: ["Frutas", "Verduras y hortalizas"],
  },
  {
    id: "despensa",
    name: "Despensa",
    emoji: "🍚",
    subcategories: [
      "Arroz",
      "Granos",
      "Aceites y vinagres",
      "Atunes, enlatados y conservas",
      "Café y chocolate",
      "Pastas",
      "Salsas y condimentos",
    ],
  },
  {
    id: "carnes",
    name: "Pollo, carne y pescado",
    emoji: "🍗",
    subcategories: ["Res", "Cerdo", "Pollo", "Pescados y mariscos"],
  },
  {
    id: "lacteos",
    name: "Lácteos, huevos y refrigerados",
    emoji: "🥛",
    subcategories: [
      "Leche",
      "Huevos",
      "Quesos",
      "Yogurt y bebidas lácteas",
      "Carnes frías y embutidos",
    ],
  },
  {
    id: "panaderia",
    name: "Panadería y repostería",
    emoji: "🍞",
    subcategories: ["Panadería empacada", "Panadería fresca", "Postres y tortas"],
  },
  {
    id: "galletas",
    name: "Galletas",
    emoji: "🍪",
    subcategories: ["Galletas dulces", "Galletas saladas", "Galletas saludables"],
  },
  {
    id: "dulces",
    name: "Dulces y chocolatería",
    emoji: "🍫",
    subcategories: ["Chocolatería", "Confitería", "Gomitas"],
  },
  {
    id: "bebidas",
    name: "Bebidas",
    emoji: "🥤",
    subcategories: ["Gaseosas", "Aguas", "Jugos"],
  },
];

export const categoryById = (id: string): Category | undefined =>
  categories.find((c) => c.id === id);
