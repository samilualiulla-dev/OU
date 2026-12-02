import { Link } from 'react-router-dom';
import { ProductCard } from '@/components/product/ProductCard';
import { useProducts } from '@/hooks/useProducts';

export function Featured() {
  const { products } = useProducts();
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="section featured" aria-labelledby="featured-title">
      <div className="section__head">
        <div>
          <h2 id="featured-title" className="h2">Коллекция OU</h2>
          <p className="section__sub">Вещи, в которых живёт культура.</p>
        </div>
        <Link to="/catalog" className="text-link">Весь каталог</Link>
      </div>
      <div className="grid grid--4">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
