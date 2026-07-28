# MercadoFácil

Comparador de precios de mercado en Colombia: mira muchos productos y compara su
precio entre **Éxito**, **Jumbo** (Cencosud) y **Olímpica** para ahorrar en cada compra.

> ⚠️ Los precios actuales son **datos de muestra (demo)**, no oficiales. La app está
> estructurada para conectar una fuente real (feed/API/scraper/carga manual).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- lucide-react, Poppins vía `next/font`

## Arquitectura (monolito modular)

```
src/
  core/       theme, formato (COP)
  domain/     tipos + datos: retailers, catalog (categorías), products (seed), pricing (helpers)
  modules/
    shell/    MercadoApp (buscador + chips de categoría + grilla)
    catalog/  ProductCard (comparación de precios por cadena)
```

**Datos reales:** reemplazar `domain/products.ts` por una fuente de datos (misma
forma `Product`), sin tocar la UI.

## Desarrollo

```bash
npm install
npm run dev   # http://localhost:3000
```
