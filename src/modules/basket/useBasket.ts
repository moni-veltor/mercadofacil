import { useEffect, useRef, useState } from "react";
import type { ListItem } from "@/domain/basket";

const KEY = "mercadofacil_lista";

/** Lista de mercado del usuario, persistida en localStorage. */
export function useBasket() {
  const [items, setItems] = useState<ListItem[]>([]);
  const skipSave = useRef(true);

  // Cargar al montar.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  // Guardar en cada cambio (saltando la carga inicial).
  useEffect(() => {
    if (skipSave.current) {
      skipSave.current = false;
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const qtyOf = (id: string) => items.find((i) => i.productId === id)?.qty ?? 0;

  function add(id: string) {
    setItems((prev) => {
      const found = prev.find((i) => i.productId === id);
      if (found) return prev.map((i) => (i.productId === id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { productId: id, qty: 1 }];
    });
  }

  function dec(id: string) {
    setItems((prev) =>
      prev.flatMap((i) =>
        i.productId === id ? (i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : []) : [i],
      ),
    );
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((i) => i.productId !== id));
  }

  function clear() {
    setItems([]);
  }

  const count = items.reduce((s, i) => s + i.qty, 0);

  return { items, qtyOf, add, dec, remove, clear, count };
}
