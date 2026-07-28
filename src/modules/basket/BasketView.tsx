import { ArrowLeft, Trash2 } from "lucide-react";
import { money } from "@/core/format";
import { fontDisplay, fontMono, theme } from "@/core/theme";
import { categoryById } from "@/domain/catalog";
import { retailerById } from "@/domain/retailers";
import { computeBasket, type ListItem } from "@/domain/basket";
import type { Product } from "@/domain/types";

export function BasketView({
  items,
  products,
  onAdd,
  onDec,
  onRemove,
  onClear,
  onBack,
}: {
  items: ListItem[];
  products: Product[];
  onAdd: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onBack: () => void;
}) {
  const result = computeBasket(items, products);
  const { rows, storeTotals, bestSingle, combinationTotal, combinationStores, savingsVsBestSingle } = result;

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-1 text-xs mb-3" style={{ color: theme.muted }}>
        <ArrowLeft size={14} /> Seguir comprando
      </button>
      <div className="text-xl mb-4" style={fontDisplay}>Tu mercado</div>

      {rows.length === 0 ? (
        <div className="text-sm text-center py-16" style={{ color: theme.muted }}>
          Tu lista está vacía. Agrega productos desde el catálogo con
          &quot;+ Agregar a mi lista&quot;.
        </div>
      ) : (
        <>
          {/* Mejor combinación (hero) */}
          <div className="rounded-2xl p-4 mb-3" style={{ background: theme.primary, color: "#fff" }}>
            <div className="text-xs" style={{ color: "rgba(255,255,255,0.85)" }}>
              Mejor precio total (cada producto donde es más barato)
            </div>
            <div className="text-3xl mt-1" style={{ ...fontMono }}>{money(combinationTotal)}</div>
            <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.9)" }}>
              {bestSingle && savingsVsBestSingle > 0
                ? `Ahorras ${money(savingsVsBestSingle)} vs. comprar todo en ${retailerById(bestSingle.id)?.name}`
                : "El menor costo posible para tu lista"}
              {" · "}visitando {combinationStores} súper{combinationStores === 1 ? "" : "s"}
            </div>
          </div>

          {/* Comprando todo en un solo súper */}
          <div className="rounded-2xl p-4 mb-3" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
            <div className="text-xs mb-2" style={{ color: theme.muted }}>
              Comprando todo en un solo supermercado
            </div>
            {storeTotals.map((s) => {
              const r = retailerById(s.id);
              const isBest = bestSingle?.id === s.id;
              return (
                <div key={s.id} className="flex items-center justify-between py-1.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: r?.color }} />
                    <span className="text-sm" style={{ color: theme.ink }}>{r?.name}</span>
                    {s.missing > 0 && (
                      <span className="text-[11px]" style={{ color: theme.accent }}>
                        le faltan {s.missing}
                      </span>
                    )}
                    {isBest && (
                      <span className="text-[10px] font-medium rounded-full px-2 py-0.5" style={{ background: theme.primaryLight, color: theme.primary }}>
                        más barato completo
                      </span>
                    )}
                  </div>
                  <span
                    className="text-sm"
                    style={{ ...fontMono, color: isBest ? theme.primaryDark : theme.ink }}
                  >
                    {money(s.total)}
                  </span>
                </div>
              );
            })}
            {!bestSingle && (
              <div className="text-[11px] mt-2" style={{ color: theme.accent }}>
                Ningún súper tiene todos tus productos. La mejor combinación los cubre todos.
              </div>
            )}
          </div>

          {/* Detalle de la lista */}
          <div className="text-xs uppercase tracking-wide mb-2 mt-4" style={{ color: theme.muted, letterSpacing: "0.06em" }}>
            Tu lista ({rows.length})
          </div>
          {rows.map(({ product, qty, best }) => (
            <div
              key={product.id}
              className="rounded-xl p-3 mb-2 flex items-center gap-3"
              style={{ background: theme.surface, border: `1px solid ${theme.border}` }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0" style={{ background: theme.primaryLight }}>
                {categoryById(product.categoryId)?.emoji ?? "🛒"}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium leading-tight" style={{ color: theme.ink }}>
                  {product.brand} {product.name}
                </div>
                <div className="text-[11px]" style={{ color: theme.muted }}>
                  {product.size}
                  {best
                    ? ` · más barato en ${retailerById(best.id)?.name}: ${money(best.price)}`
                    : " · sin precio"}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => onDec(product.id)} className="w-7 h-7 rounded-lg text-base" style={{ border: `1px solid ${theme.border}`, color: theme.primary }} aria-label="Quitar uno">−</button>
                <span className="text-sm w-5 text-center" style={fontMono}>{qty}</span>
                <button onClick={() => onAdd(product.id)} className="w-7 h-7 rounded-lg text-base" style={{ border: `1px solid ${theme.border}`, color: theme.primary }} aria-label="Agregar uno">+</button>
                <button onClick={() => onRemove(product.id)} className="ml-1 p-1" style={{ color: theme.muted }} aria-label="Eliminar">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}

          <button onClick={onClear} className="text-xs mt-2" style={{ color: theme.muted }}>
            Vaciar lista
          </button>
        </>
      )}
    </div>
  );
}
