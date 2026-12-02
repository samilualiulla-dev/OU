import { shop } from '@/config/shop';
import { API_URL, apiPost } from './api';

export interface OrderCustomer {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  comment: string;
}

export interface OrderLine {
  productId: string;
  name: string;
  size?: string;
  color?: string;
  quantity: number;
  price: number;
}

export interface OrderPayload {
  customer: OrderCustomer;
  lines: OrderLine[];
  subtotal: number;
  delivery: number | null;
  total: number;
}

export interface OrderResult {
  id: string;
  createdAt: string;
  demo: boolean;
}

const DEMO_KEY = 'ou.demo-orders.v1';

/**
 * С backend — POST /orders. Без него — ТЕСТОВЫЙ режим: заказ никуда не
 * отправляется и не оплачивается, а только сохраняется в localStorage браузера.
 */
export async function createOrder(payload: OrderPayload): Promise<OrderResult> {
  if (API_URL) {
    const res = await apiPost<{ id: string; createdAt: string }>('/orders', payload);
    return { ...res, demo: false };
  }
  const result: OrderResult = {
    id: `TEST-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    demo: true,
  };
  try {
    const prev = JSON.parse(localStorage.getItem(DEMO_KEY) ?? '[]');
    localStorage.setItem(DEMO_KEY, JSON.stringify([{ ...result, ...payload }, ...prev].slice(0, 20)));
  } catch {
    /* хранилище недоступно — заказ всё равно считается тестовым */
  }
  await new Promise((r) => setTimeout(r, 500));
  return result;
}

export const deliveryCost = (subtotal: number): number | null => {
  const { flatRate, freeFrom } = shop.delivery;
  if (flatRate == null) return null;
  if (freeFrom != null && subtotal >= freeFrom) return 0;
  return flatRate;
};
