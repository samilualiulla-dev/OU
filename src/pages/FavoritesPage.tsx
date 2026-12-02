import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useFavorites } from '@/store/FavoritesContext';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/product/ProductCard';

export default function FavoritesPage() {
  usePageMeta('Избранное');
  const { ids } = useFavorites();
  const { products } = useProducts();
  const list = products.filter((p) => ids.includes(p.id));

  return (
    <div className="page">
      <header className="page-head">
        <h1 className="h1">Избранное</h1>
        {list.length > 0 && <p className="page-head__sub">Вещи, к которым хочется вернуться.</p>}
      </header>
      {list.length === 0 ? (
        <div className="empty">
          <p>Здесь пока пусто. Нажмите на сердечко у товара, чтобы сохранить его — список останется в этом браузере.</p>
          <Link to="/catalog" className="btn btn--dark">Открыть каталог</Link>
        </div>
      ) : (
        <div className="grid grid--4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
