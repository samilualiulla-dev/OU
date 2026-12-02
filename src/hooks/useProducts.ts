import { useEffect, useState } from 'react';
import { fetchProducts, getInitialProducts } from '@/services/catalog';
import type { Product } from '@/types/product';

export function useProducts() {
  const [products, setProducts] = useState<Product[] | null>(getInitialProducts);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (products) return;
    fetchProducts()
      .then(setProducts)
      .catch(() => setError('Не удалось загрузить каталог. Обновите страницу.'));
  }, [products]);

  return { products: products ?? [], loading: !products && !error, error };
}
