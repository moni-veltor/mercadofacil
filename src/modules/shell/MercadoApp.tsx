"use client";

import { useState } from "react";
import { ShoppingBasket, ShoppingCart } from "lucide-react";
import { fontBody, fontDisplay, theme } from "@/core/theme";
import { products } from "@/domain/products";
import { useBasket } from "@/modules/basket/useBasket";
import { BasketView } from "@/modules/basket/BasketView";
import { ListBuilder } from "@/modules/builder/ListBuilder";

export function MercadoApp() {
  const [view, setView] = useState<"build" | "list">("build");
  const basket = useBasket();

  return (
    <div className="min-h-screen" style={{ background: theme.bg, color: theme.ink, ...fontBody }}>
      {/* Header */}
      <header
        className="sticky top-0 z-10"
        style={{ background: theme.surface, borderBottom: `1px solid ${theme.border}` }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => setView("build")} className="flex items-center gap-2" aria-label="Inicio">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: theme.primary }}>
              <ShoppingBasket size={18} color="#fff" />
            </div>
            <div className="text-left">
              <div className="text-lg leading-none" style={fontDisplay}>
                Mercado<span style={{ color: theme.primary }}>Fácil</span>
              </div>
              <div className="text-[11px]" style={{ color: theme.muted }}>Compara y ahorra</div>
            </div>
          </button>

          <button
            onClick={() => setView("list")}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: theme.bg, border: `1px solid ${theme.border}` }}
            aria-label="Ver comparación"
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
      </header>

      <main className="max-w-6xl mx-auto px-4 py-4">
        <div
          className="text-[11px] rounded-lg px-3 py-2 mb-4"
          style={{ background: theme.accentLight, color: theme.accent }}
        >
          Precios de muestra (demo). Próximamente con datos reales de cada cadena.
        </div>

        {view === "list" ? (
          <BasketView
            items={basket.items}
            products={products}
            onAdd={basket.add}
            onDec={basket.dec}
            onRemove={basket.remove}
            onClear={basket.clear}
            onBack={() => setView("build")}
          />
        ) : (
          <ListBuilder basket={basket} onOpenComparison={() => setView("list")} />
        )}
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-8 text-center text-[11px]" style={{ color: theme.muted }}>
        MercadoFácil · Comparador de precios · Colombia
      </footer>
    </div>
  );
}
