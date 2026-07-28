"use client";

import { useMemo, useState } from "react";
import { Search, ShoppingBasket, ShoppingCart } from "lucide-react";
import { money } from "@/core/format";
import { fontBody, fontDisplay, fontMono, theme } from "@/core/theme";
import { categories } from "@/domain/catalog";
import { products } from "@/domain/products";
import { cheapest, savings } from "@/domain/pricing";
import { productUnit, unitPrice } from "@/domain/units";
import { matchProduct } from "@/domain/search";
import { computeBasket } from "@/domain/basket";
import type { Product } from "@/domain/types";
import { ProductCard } from "@/modules/catalog/ProductCard";
import { useBasket } from "@/modules/basket/useBasket";
import { BasketView } from "@/modules/basket/BasketView";

const TODO = "todo";

type SortKey = "relevancia" | "precio" | "unitario" | "ahorro";

function bestUnitValue(p: Product): number {
  const b = cheapest(p);
  return b ? unitPrice(b.price, productUnit(p)).value : Infinity;
}

export function MercadoApp() {
  const [category, setCategory] = useState<string>(TODO);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("relevancia");
  const [view, setView] = useState<"catalog" | "list">("catalog");
  const basket = useBasket();
  const basketResult = useMemo(() => computeBasket(basket.items, products), [basket.items]);

  const sorted = useMemo(() => {
    const arr = products.filter(
      (p) => (category === TODO || p.categoryId === category) && matchProduct(query, p),
    );
    if (sort === "precio") {
      arr.sort((a, b) => (cheapest(a)?.price ?? Infinity) - (cheapest(b)?.price ?? Infinity));
    } else if (sort === "unitario") {
      arr.sort((a, b) => bestUnitValue(a) - bestUnitValue(b));
    } else if (sort === "ahorro") {
      arr.sort((a, b) => savings(b) - savings(a));
    }
    return arr;
  }, [category, query, sort]);

  return (
    <div className="min-h-screen" style={{ background: theme.bg, color: theme.ink, ...fontBody }}>
      {/* Header */}
      <header
        className="sticky top-0 z-10"
        style={{ background: theme.surface, borderBottom: `1px solid ${theme.border}` }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView("catalog")}
              className="flex items-center gap-2 shrink-0"
              aria-label="Inicio"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: theme.primary }}
              >
                <ShoppingBasket size={18} color="#fff" />
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-lg leading-none" style={fontDisplay}>
                  Mercado<span style={{ color: theme.primary }}>Fácil</span>
                </div>
                <div className="text-[11px]" style={{ color: theme.muted }}>
                  Compara y ahorra
                </div>
              </div>
            </button>

            <div className="flex-1 relative">
              <Search
                size={16}
                color={theme.muted}
                style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
              />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setView("catalog");
                }}
                placeholder="Busca un producto o marca…"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm outline-none"
                style={{ background: theme.bg, border: `1px solid ${theme.border}` }}
              />
            </div>

            <button
              onClick={() => setView("list")}
              className="relative shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: theme.bg, border: `1px solid ${theme.border}` }}
              aria-label="Mi lista"
            >
              <ShoppingCart size={18} color={theme.ink} />
              {basket.count > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ background: theme.accent, color: "#fff" }}
                >
                  {basket.count}
                </span>
              )}
            </button>
          </div>

          {/* Chips de categorías (solo en catálogo) */}
          {view === "catalog" && (
            <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
              <Chip active={category === TODO} onClick={() => setCategory(TODO)} label="Todo" emoji="🛒" />
              {categories.map((c) => (
                <Chip
                  key={c.id}
                  active={category === c.id}
                  onClick={() => setCategory(c.id)}
                  label={c.name}
                  emoji={c.emoji}
                />
              ))}
            </div>
          )}
        </div>
      </header>

      <main
        className="max-w-6xl mx-auto px-4 py-4"
        style={{ paddingBottom: view === "catalog" && basket.count > 0 ? 96 : undefined }}
      >
        {view === "list" ? (
          <BasketView
            items={basket.items}
            products={products}
            onAdd={basket.add}
            onDec={basket.dec}
            onRemove={basket.remove}
            onClear={basket.clear}
            onBack={() => setView("catalog")}
          />
        ) : (
          <>
            <div
              className="text-[11px] rounded-lg px-3 py-2 mb-4"
              style={{ background: theme.accentLight, color: theme.accent }}
            >
              Precios de muestra (demo). Próximamente con datos reales de cada cadena.
            </div>

            <div className="flex items-center justify-between mb-3 gap-3">
              <div className="text-xs" style={{ color: theme.muted }}>
                {sorted.length} producto{sorted.length === 1 ? "" : "s"}
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="text-xs rounded-lg px-2 py-1.5 outline-none"
                style={{ background: theme.surface, border: `1px solid ${theme.border}`, color: theme.ink }}
              >
                <option value="relevancia">Ordenar: Relevancia</option>
                <option value="precio">Precio más bajo</option>
                <option value="unitario">Precio unitario</option>
                <option value="ahorro">Mayor ahorro</option>
              </select>
            </div>

            {sorted.length === 0 ? (
              <div className="text-sm text-center py-16" style={{ color: theme.muted }}>
                No encontramos productos. Prueba con otra búsqueda o categoría.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {sorted.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    qty={basket.qtyOf(p.id)}
                    onAdd={() => basket.add(p.id)}
                    onDec={() => basket.dec(p.id)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-8 text-center text-[11px]" style={{ color: theme.muted }}>
        MercadoFácil · Comparador de precios · Colombia
      </footer>

      {/* Barra fija: avance de la lista mientras compras */}
      {view === "catalog" && basket.count > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-20" style={{ background: theme.primary }}>
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px]" style={{ color: "rgba(255,255,255,0.85)" }}>
                {basket.count} en tu lista · mejor precio total
              </div>
              <div className="text-base leading-tight" style={{ ...fontMono, color: "#fff" }}>
                {money(basketResult.combinationTotal)}
              </div>
            </div>
            <button
              onClick={() => setView("list")}
              className="shrink-0 px-4 py-2 rounded-xl text-sm font-medium"
              style={{ background: "#fff", color: theme.primary }}
            >
              Ver mi mercado →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  label,
  emoji,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  emoji: string;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium shrink-0"
      style={{
        background: active ? theme.primary : theme.surface,
        color: active ? "#fff" : theme.ink,
        border: `1px solid ${active ? theme.primary : theme.border}`,
      }}
    >
      <span>{emoji}</span>
      {label}
    </button>
  );
}
