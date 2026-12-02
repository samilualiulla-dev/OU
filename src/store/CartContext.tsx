import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export interface CartItem {
  /** productId|size|color — одна позиция на комбинацию вариантов */
  key: string;
  productId: string;
  size?: string;
  colorId: string;
  quantity: number;
}

interface CartApi {
  items: CartItem[];
  count: number;
  add: (item: Omit<CartItem, 'key'>) => void;
  remove: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  /** Сменить размер или цвет позиции; совпавшие позиции объединяются */
  changeVariant: (key: string, patch: { size?: string; colorId?: string }) => void;
  clear: () => void;
}

export const MAX_QTY = 20;
const makeKey = (productId: string, size: string | undefined, colorId: string) =>
  [productId, size ?? '', colorId].join('|');

const CartCtx = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>('ou.cart.v1', []);

  const add = useCallback<CartApi['add']>(
    (item) =>
      setItems((list) => {
        const key = makeKey(item.productId, item.size, item.colorId);
        const existing = list.find((i) => i.key === key);
        if (existing) {
          return list.map((i) =>
            i.key === key ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + item.quantity) } : i,
          );
        }
        return [...list, { ...item, key }];
      }),
    [setItems],
  );

  const remove = useCallback((key: string) => setItems((l) => l.filter((i) => i.key !== key)), [setItems]);

  const setQuantity = useCallback(
    (key: string, quantity: number) =>
      setItems((l) =>
        l.map((i) => (i.key === key ? { ...i, quantity: Math.max(1, Math.min(MAX_QTY, quantity)) } : i)),
      ),
    [setItems],
  );

  const changeVariant = useCallback<CartApi['changeVariant']>(
    (key, patch) =>
      setItems((list) => {
        const current = list.find((i) => i.key === key);
        if (!current) return list;
        const next = { ...current, ...patch };
        next.key = makeKey(next.productId, next.size, next.colorId);
        const rest = list.filter((i) => i.key !== key);
        const twin = rest.find((i) => i.key === next.key);
        if (twin) {
          return rest.map((i) =>
            i.key === twin.key ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + current.quantity) } : i,
          );
        }
        const idx = list.findIndex((i) => i.key === key);
        const copy = [...rest];
        copy.splice(idx, 0, next);
        return copy;
      }),
    [setItems],
  );

  const clear = useCallback(() => setItems([]), [setItems]);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.quantity, 0),
      add,
      remove,
      setQuantity,
      changeVariant,
      clear,
    }),
    [items, add, remove, setQuantity, changeVariant, clear],
  );

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
