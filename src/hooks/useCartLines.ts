import { useMemo } from 'react';
import { useCart, type CartItem } from '@/store/CartContext';
import { useProducts } from './useProducts';
import type { Product, ProductColor } from '@/types/product';

export interface CartLine extends CartItem {
  product: Product;
  color: ProductColor;
  lineTotal: number;
}

/** Позиции корзины вместе с актуальными данными товара (цена берётся из каталога) */
export function useCartLines() {
  const { items } = useCart();
  const { products } = useProducts();
  return useMemo(() => {
    const lines: CartLine[] = [];
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) continue; // товар сняли с продажи
      const color = product.colors.find((c) => c.id === item.colorId) ?? product.colors[0];
      lines.push({ ...item, product, color, lineTotal: product.price * item.quantity });
    }
    const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
    const count = lines.reduce((s, l) => s + l.quantity, 0);
    return { lines, subtotal, count };
  }, [items, products]);
}
