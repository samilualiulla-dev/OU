import { products as localProducts } from '@/data/products';
import type { Product } from '@/types/product';
import { API_URL, apiGet } from './api';

/**
 * Единая точка доступа к товарам.
 * Без VITE_API_URL — локальные демо-данные. С ним — GET /products.
 * Страницы обращаются только сюда, поэтому подключение backend не трогает UI.
 */
let cache: Product[] | null = null;

export async function fetchProducts(): Promise<Product[]> {
  if (cache) return cache;
  cache = API_URL ? await apiGet<Product[]>('/products') : localProducts;
  return cache;
}

export const getInitialProducts = (): Product[] | null => (API_URL ? cache : localProducts);
