"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ListChecks, Plus, X } from "lucide-react";
import { fontDisplay, theme } from "@/core/theme";
import { products } from "@/domain/products";
import { matchProduct } from "@/domain/search";
import { ProductCard } from "@/modules/catalog/ProductCard";

const TERMS_KEY = "mercadofacil_terms";

interface BasketApi {
  qtyOf: (id: string) => number;
  add: (id: string) => void;
  dec: (id: string) => void;
  count: number;
}

export function ListBuilder({
  basket,
  onOpenComparison,
}: {
  basket: BasketApi;
  onOpenComparison: () => void;
}) {
  const [terms, setTerms] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const skip = useRef(true);

  // Persistir la lista de términos (localStorage).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(TERMS_KEY);
      if (raw) setTerms(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    if (skip.current) {
      skip.current = false;
      return;
    }
    try {
      localStorage.setItem(TERMS_KEY, JSON.stringify(terms));
    } catch {
      /* ignore */
    }
  }, [terms]);

  const q = query.trim();
  const results = q ? products.filter((p) => matchProduct(q, p)) : products;

  function addTerm(raw: string) {
    const t = raw.trim();
    if (!t) return;
    setTerms((prev) =>
      prev.some((x) => x.toLowerCase() === t.toLowerCase()) ? prev : [...prev, t],
    );
    setQuery(t);
  }

  function removeTerm(t: string) {
    setTerms((prev) => prev.filter((x) => x !== t));
  }

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* IZQUIERDA: tu lista */}
      <aside className="md:w-72 shrink-0 md:sticky md:top-24 md:self-start">
        <div className="rounded-2xl p-4" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
          <div className="flex items-center gap-2 mb-1">
            <ListChecks size={16} color={theme.primary} />
            <span style={fontDisplay}>Tu lista</span>
          </div>
          <div className="text-[11px] mb-3" style={{ color: theme.muted }}>
            Escribe un producto (ej. arroz) y elige a la derecha.
          </div>

          <form onSubmit={(e) => { e.preventDefault(); addTerm(query); }} className="flex gap-2 mb-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="arroz, pasta, leche…"
              className="flex-1 px-3 py-2 rounded-lg text-sm outline-none min-w-0"
              style={{ background: theme.bg, border: `1px solid ${theme.border}` }}
            />
            <button
              type="submit"
              className="w-9 shrink-0 rounded-lg flex items-center justify-center"
              style={{ background: theme.primary, color: "#fff" }}
              aria-label="Agregar a la lista"
            >
              <Plus size={16} />
            </button>
          </form>

          {terms.length === 0 ? (
            <div className="text-xs" style={{ color: theme.muted }}>
              Tu lista está vacía. Escribe tu primer producto arriba.
            </div>
          ) : (
            <div className="flex flex-col gap-1.5">
              {terms.map((t) => {
                const active = t.toLowerCase() === q.toLowerCase();
                return (
                  <div
                    key={t}
                    className="flex items-center justify-between rounded-lg px-2.5 py-1.5"
                    style={{
                      background: active ? theme.primaryLight : theme.bg,
                      border: `1px solid ${active ? theme.primary : "transparent"}`,
                    }}
                  >
                    <button
                      onClick={() => setQuery(t)}
                      className="text-sm text-left flex-1 capitalize"
                      style={{ color: active ? theme.primaryDark : theme.ink }}
                    >
                      {t}
                    </button>
                    <button onClick={() => removeTerm(t)} style={{ color: theme.muted }} aria-label="Quitar de la lista">
                      <X size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          <button
            onClick={onOpenComparison}
            disabled={basket.count === 0}
            className="w-full mt-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-1"
            style={{
              background: basket.count ? theme.primary : theme.border,
              color: basket.count ? "#fff" : theme.muted,
            }}
          >
            Ver comparación ({basket.count}) <ArrowRight size={15} />
          </button>
        </div>
      </aside>

      {/* DERECHA: productos que coinciden */}
      <section className="flex-1 min-w-0">
        <div className="text-sm mb-3" style={{ color: theme.muted }}>
          {q ? (
            <>
              Opciones para{" "}
              <span style={{ color: theme.ink, fontWeight: 600 }} className="capitalize">
                “{q}”
              </span>{" "}
              · {results.length}
            </>
          ) : (
            <>Todos los productos · {results.length}</>
          )}
        </div>

        {results.length === 0 ? (
          <div className="text-sm text-center py-16" style={{ color: theme.muted }}>
            No encontramos productos para “{q}”. Prueba con otro nombre.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {results.map((p) => (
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
      </section>
    </div>
  );
}
