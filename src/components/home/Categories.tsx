import { Link } from 'react-router-dom';
import { categories } from '@/data/categories';
import { useProducts } from '@/hooks/useProducts';
import { ProductArt } from '@/components/product/ProductArt';
import type { CategoryId } from '@/types/product';
import { plural } from '@/lib/format';

// Обложки категорий. Замените на фотографии, когда они появятся.
const COVERS: Record<CategoryId, { art: 'hoodie' | 'tote' | 'bracelet'; color: string }> = {
  clothing: { art: 'hoodie', color: '#D6C0A0' },
  accessories: { art: 'tote', color: '#E2D3B8' },
  handmade: { art: 'bracelet', color: '#76513B' },
};

export function Categories() {
  const { products } = useProducts();
  return (
    <section className="section" aria-labelledby="cats-title">
      <div className="section__head">
        <h2 id="cats-title" className="h2">Категории</h2>
      </div>
      <div className="cats">
        {categories.map((c) => {
          const n = products.filter((p) => p.category === c.id).length;
          return (
            <Link key={c.id} to={`/catalog?category=${c.id}`} className="cat">
              <div className="cat__media">
                <ProductArt product={{ art: COVERS[c.id].art, name: c.name }} color={COVERS[c.id].color} />
              </div>
              <div className="cat__text">
                <span className="cat__label">{c.label}</span>
                <span className="cat__name">{c.name}</span>
                <span className="cat__count">
                  {n} {plural(n, 'товар', 'товара', 'товаров')}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
