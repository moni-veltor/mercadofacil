import type { Product } from "./types";

// ⚠️ DATOS DE MUESTRA (demo). Precios ilustrativos, no oficiales ni actuales.
// Reemplazar por una fuente real (feed/API/scraper/carga manual) más adelante.
export const products: Product[] = [
  // ---- Aseo del hogar ----
  { id: "fab-5000", name: "Detergente en polvo Limón", brand: "Fab", size: "5000 g", categoryId: "aseo", subcategory: "Jabones, detergentes y limpiadores", prices: { exito: 38900, jumbo: 39900, olimpica: 37500 } },
  { id: "ariel-2800", name: "Detergente Poder + Oxi", brand: "Ariel", size: "2800 g", categoryId: "aseo", subcategory: "Jabones, detergentes y limpiadores", prices: { exito: 42990, jumbo: 41500, olimpica: 43900 } },
  { id: "jabon-rey-x3", name: "Jabón de barra Azul x3", brand: "Rey", size: "300 g", categoryId: "aseo", subcategory: "Jabones, detergentes y limpiadores", prices: { exito: 8900, jumbo: 9200, olimpica: 8500 } },
  { id: "axion-450", name: "Lavaloza Limón", brand: "Axion", size: "450 g", categoryId: "aseo", subcategory: "Lavalozas y desengrasantes", prices: { exito: 7490, jumbo: 6990, olimpica: 7200 } },
  { id: "suavitel-1800", name: "Suavizante Field Flowers", brand: "Suavitel", size: "1800 ml", categoryId: "aseo", subcategory: "Suavizantes", prices: { exito: 15900, jumbo: 16400, olimpica: 15200 } },
  { id: "limpido-2000", name: "Blanqueador Original", brand: "Límpido", size: "2000 ml", categoryId: "aseo", subcategory: "Jabones, detergentes y limpiadores", prices: { exito: 8990, jumbo: 8700, olimpica: 9100 } },
  { id: "familia-x12", name: "Papel higiénico Doble Hoja x12", brand: "Familia", size: "12 rollos", categoryId: "aseo", subcategory: "Papel higiénico", prices: { exito: 21900, jumbo: 22500, olimpica: 20990 } },

  // ---- Despensa ----
  { id: "arroz-diana-5000", name: "Arroz Blanco", brand: "Diana", size: "5000 g", categoryId: "despensa", subcategory: "Arroz y granos", prices: { exito: 21900, jumbo: 22400, olimpica: 21500 } },
  { id: "arroz-roa-500", name: "Arroz Blanco", brand: "Roa", size: "500 g", categoryId: "despensa", subcategory: "Arroz y granos", prices: { exito: 2650, jumbo: 2800, olimpica: 2590 } },
  { id: "aceite-gourmet-3000", name: "Aceite Vegetal", brand: "Gourmet", size: "3000 ml", categoryId: "despensa", subcategory: "Aceites y vinagres", prices: { exito: 32900, jumbo: 31900, olimpica: 33500 } },
  { id: "aceite-premier-1000", name: "Aceite de Girasol", brand: "Premier", size: "1000 ml", categoryId: "despensa", subcategory: "Aceites y vinagres", prices: { exito: 12900, jumbo: 13200, olimpica: 12500 } },
  { id: "atun-vancamps", name: "Atún Lomitos en Agua", brand: "Van Camp's", size: "160 g", categoryId: "despensa", subcategory: "Atunes, enlatados y conservas", prices: { exito: 6490, jumbo: 5990, olimpica: 6200 } },
  { id: "cafe-sellorojo-500", name: "Café Molido", brand: "Sello Rojo", size: "500 g", categoryId: "despensa", subcategory: "Café y chocolate", prices: { exito: 18900, jumbo: 19400, olimpica: 18500 } },
  { id: "chocolate-corona", name: "Chocolate Amargo pastillas", brand: "Corona", size: "500 g", categoryId: "despensa", subcategory: "Café y chocolate", prices: { exito: 9900, jumbo: 10200, olimpica: 9600 } },
  { id: "pasta-doria-500", name: "Espagueti", brand: "Doria", size: "500 g", categoryId: "despensa", subcategory: "Pastas", prices: { exito: 4290, jumbo: 4100, olimpica: 4390 } },
  { id: "lenteja-500", name: "Lenteja", brand: "Diana", size: "500 g", categoryId: "despensa", subcategory: "Arroz y granos", prices: { exito: 3990, jumbo: 4200, olimpica: 3850 } },
  { id: "salsa-fruco-400", name: "Salsa de Tomate", brand: "Fruco", size: "400 g", categoryId: "despensa", subcategory: "Salsas y condimentos", prices: { exito: 7290, jumbo: 6990, olimpica: 7100 } },

  // ---- Lácteos, huevos y refrigerados ----
  { id: "leche-alqueria-1100", name: "Leche Entera", brand: "Alquería", size: "1100 ml", categoryId: "lacteos", subcategory: "Leche", prices: { exito: 4590, jumbo: 4700, olimpica: 4490 } },
  { id: "leche-colanta-1100", name: "Leche Entera", brand: "Colanta", size: "1100 ml", categoryId: "lacteos", subcategory: "Leche", prices: { exito: 4490, jumbo: 4600, olimpica: 4390 } },
  { id: "huevos-kikes-30", name: "Huevos Rojos AA x30", brand: "Kikes", size: "30 unidades", categoryId: "lacteos", subcategory: "Huevos", prices: { exito: 18900, jumbo: 19500, olimpica: 18200 } },
  { id: "yogurt-alpina-1000", name: "Yogurt Original Fresa", brand: "Alpina", size: "1000 g", categoryId: "lacteos", subcategory: "Yogurt y bebidas lácteas", prices: { exito: 9900, jumbo: 9600, olimpica: 10100 } },
  { id: "queso-colanta-500", name: "Queso Campesino", brand: "Colanta", size: "500 g", categoryId: "lacteos", subcategory: "Quesos", prices: { exito: 13900, jumbo: 14200, olimpica: 13500 } },
  { id: "salchicha-zenu-x5", name: "Salchicha Ranchera", brand: "Zenú", size: "5 unidades", categoryId: "lacteos", subcategory: "Carnes frías y embutidos", prices: { exito: 11900, jumbo: 12400, olimpica: 11500 } },

  // ---- Frutas y verduras ----
  { id: "banano-kg", name: "Banano", brand: "A granel", size: "1 kg", categoryId: "frutas-verduras", subcategory: "Frutas", prices: { exito: 3200, jumbo: 3400, olimpica: 2990 } },
  { id: "tomate-kg", name: "Tomate Chonto", brand: "A granel", size: "1 kg", categoryId: "frutas-verduras", subcategory: "Verduras y hortalizas", prices: { exito: 4500, jumbo: 4200, olimpica: 4700 } },
  { id: "papa-kg", name: "Papa Pastusa", brand: "A granel", size: "1 kg", categoryId: "frutas-verduras", subcategory: "Verduras y hortalizas", prices: { exito: 3800, jumbo: 4000, olimpica: 3600 } },
  { id: "aguacate-un", name: "Aguacate Hass", brand: "A granel", size: "1 unidad", categoryId: "frutas-verduras", subcategory: "Frutas", prices: { exito: 2900, jumbo: 2700, olimpica: 3100 } },
  { id: "manzana-kg", name: "Manzana Roja importada", brand: "A granel", size: "1 kg", categoryId: "frutas-verduras", subcategory: "Frutas", prices: { exito: 8900, jumbo: 9200, olimpica: 8500 } },

  // ---- Pollo, carne y pescado ----
  { id: "pechuga-kg", name: "Pechuga de Pollo", brand: "Pimpollo", size: "1 kg", categoryId: "carnes", subcategory: "Pollo", prices: { exito: 14900, jumbo: 15400, olimpica: 14500 } },
  { id: "molida-res-kg", name: "Carne Molida de Res", brand: "A granel", size: "1 kg", categoryId: "carnes", subcategory: "Res", prices: { exito: 23900, jumbo: 24500, olimpica: 22900 } },
  { id: "tilapia-kg", name: "Filete de Tilapia", brand: "A granel", size: "1 kg", categoryId: "carnes", subcategory: "Pescados y mariscos", prices: { exito: 26900, jumbo: 25900, olimpica: 27500 } },

  // ---- Panadería, galletas, dulces, bebidas ----
  { id: "pan-bimbo-tajado", name: "Pan Tajado Blanco", brand: "Bimbo", size: "580 g", categoryId: "panaderia", subcategory: "Panadería empacada", prices: { exito: 8900, jumbo: 9200, olimpica: 8600 } },
  { id: "galletas-festival", name: "Galletas Festival Fresa", brand: "Noel", size: "403 g", categoryId: "galletas", subcategory: "Galletas dulces", prices: { exito: 7900, jumbo: 8200, olimpica: 7600 } },
  { id: "ducales-x12", name: "Galletas Saltín Ducales x12", brand: "Noel", size: "294 g", categoryId: "galletas", subcategory: "Galletas saladas", prices: { exito: 6900, jumbo: 6600, olimpica: 7100 } },
  { id: "jet-x6", name: "Chocolatina Jet x6", brand: "Jet", size: "72 g", categoryId: "dulces", subcategory: "Chocolatería", prices: { exito: 5900, jumbo: 6200, olimpica: 5700 } },
  { id: "coca-cola-1500", name: "Gaseosa Coca-Cola", brand: "Coca-Cola", size: "1500 ml", categoryId: "bebidas", subcategory: "Gaseosas", prices: { exito: 5200, jumbo: 5000, olimpica: 5400 } },
  { id: "agua-cristal-600", name: "Agua sin gas", brand: "Cristal", size: "600 ml", categoryId: "bebidas", subcategory: "Aguas", prices: { exito: 1800, jumbo: 1900, olimpica: 1700 } },
  { id: "hit-tampico-1500", name: "Jugo Hit Mora", brand: "Hit", size: "1500 ml", categoryId: "bebidas", subcategory: "Jugos", prices: { exito: 5500, jumbo: 5300, olimpica: 5700 } },
];
