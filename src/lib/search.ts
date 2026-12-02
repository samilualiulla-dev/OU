import type { Product } from '@/types/product';
import { categoryById } from '@/data/categories';

const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е').trim();

/** Простой поиск по названию, описанию, материалу, категории и орнаменту */
export function searchProducts(products: Product[], query: string): Product[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products
    .map((p) => {
      const hay = norm(
        [p.name, p.shortDescription, p.description, p.material, categoryById(p.category).name, p.ornament?.name ?? '']
          .join(' '),
      );
      const title = norm(p.name);
      let score = 0;
      for (const w of words) {
        if (!hay.includes(w)) return null;
        score += title.includes(w) ? 3 : 1;
      }
      return { p, score };
    })
    .filter((x): x is { p: Product; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}
