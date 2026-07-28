import { money } from "@/core/format";
import { fontMono, theme } from "@/core/theme";
import { categoryById } from "@/domain/catalog";
import { retailers } from "@/domain/retailers";
import { cheapest, savings } from "@/domain/pricing";
import { productUnit, unitPrice } from "@/domain/units";
import type { Product } from "@/domain/types";

export function ProductCard({
  product,
  qty,
  onAdd,
  onDec,
}: {
  product: Product;
  qty: number;
  onAdd: () => void;
  onDec: () => void;
}) {
  const emoji = categoryById(product.categoryId)?.emoji ?? "🛒";
  const best = cheapest(product);
  const ahorro = savings(product);
  const up = best ? unitPrice(best.price, productUnit(product)) : null;

  return (
    <div
      className="rounded-2xl p-3.5 flex flex-col"
      style={{ background: theme.surface, border: `1px solid ${theme.border}` }}
    >
      <div className="flex gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
          style={{ background: theme.primaryLight }}
        >
          {emoji}
        </div>
        <div className="min-w-0">
          <div className="text-[11px] font-medium" style={{ color: theme.primary }}>
            {product.brand}
          </div>
          <div className="text-sm font-medium leading-tight line-clamp-2" style={{ color: theme.ink }}>
            {product.name}
          </div>
          <div className="text-[11px]" style={{ color: theme.muted }}>
            {product.size}
            {up && (
              <span style={{ color: theme.primary }}> · {money(up.value)}/{up.label}</span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 mt-auto">
        {retailers.map((r) => {
          const price = product.prices[r.id];
          const isBest = best?.id === r.id && price != null;
          return (
            <div
              key={r.id}
              className="rounded-lg py-1.5 px-1 text-center"
              style={{
                background: isBest ? theme.primaryLight : "#F4F6F2",
                border: `1px solid ${isBest ? theme.primary : "transparent"}`,
              }}
            >
              <div
                className="flex items-center justify-center gap-1 text-[10px] font-medium"
                style={{ color: theme.muted }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full"
                  style={{ background: r.color }}
                />
                {r.name}
              </div>
              <div
                className="text-xs"
                style={{ ...fontMono, color: isBest ? theme.primaryDark : theme.ink }}
              >
                {price != null ? money(price) : "—"}
              </div>
              {isBest && (
                <div className="text-[9px] font-medium" style={{ color: theme.primary }}>
                  Mejor precio
                </div>
              )}
            </div>
          );
        })}
      </div>

      {ahorro > 0 && (
        <div
          className="mt-2.5 text-[11px] font-medium rounded-lg px-2 py-1 text-center"
          style={{ background: theme.accentLight, color: theme.accent }}
        >
          Ahorra hasta {money(ahorro)}
        </div>
      )}

      {qty === 0 ? (
        <button
          onClick={onAdd}
          className="mt-2.5 w-full py-2 rounded-lg text-xs font-medium"
          style={{ background: theme.primary, color: "#fff" }}
        >
          + Agregar a mi lista
        </button>
      ) : (
        <div
          className="mt-2.5 flex items-center justify-between rounded-lg"
          style={{ border: `1px solid ${theme.primary}` }}
        >
          <button onClick={onDec} className="px-4 py-1.5 text-base" style={{ color: theme.primary }} aria-label="Quitar uno">
            −
          </button>
          <span className="text-xs font-medium" style={{ color: theme.ink }}>
            {qty} en tu lista
          </span>
          <button onClick={onAdd} className="px-4 py-1.5 text-base" style={{ color: theme.primary }} aria-label="Agregar uno">
            +
          </button>
        </div>
      )}
    </div>
  );
}
